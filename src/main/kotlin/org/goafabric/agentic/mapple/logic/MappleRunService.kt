package org.goafabric.agentic.mapple.logic

import dev.langchain4j.guardrail.InputGuardrailException
import io.quarkus.runtime.annotations.RegisterForReflection
import jakarta.annotation.PreDestroy
import jakarta.enterprise.context.ApplicationScoped
import org.goafabric.agentic.mapple.agents.MappleReturnOrchestrator
import java.util.concurrent.ExecutorService
import java.util.concurrent.Executors

@ApplicationScoped
class MappleRunService(
    private val mappleReturnOrchestrator: MappleReturnOrchestrator,
    private val registry: MappleRunRegistry,
) {

    private val executor: ExecutorService = Executors.newSingleThreadExecutor { runnable ->
        Thread(runnable, "mapple-run").apply { isDaemon = true }
    }

    fun start(caseId: String, customerCase: String): RunStart {
        val runId = registry.create(caseId)

        executor.submit {
            registry.markRunning(runId)
            try {
                val result = registry.runWith(runId) { mappleReturnOrchestrator.execute(customerCase) }
                registry.complete(runId, result)
            } catch (t: Throwable) {
                if (t.isPromptInjectionBlock()) {
                    registry.block(runId, "Request blocked: possible prompt injection detected. It was not processed.")
                } else {
                    registry.fail(runId, t.rootMessage())
                }
            }
        }

        return RunStart(runId, caseId)
    }

    fun status(runId: String): RunStatus? = registry.snapshot(runId)

    @PreDestroy
    fun shutdown() {
        executor.shutdownNow()
    }
}

internal fun Throwable.isPromptInjectionBlock(): Boolean =
    generateSequence(this) { it.cause }.any { it is InputGuardrailException }

internal fun Throwable.rootMessage(): String =
    generateSequence(this) { it.cause }
        .mapNotNull { it.message }
        .lastOrNull()
        ?: toString()

@RegisterForReflection
data class RunStart(val runId: String, val caseId: String)
