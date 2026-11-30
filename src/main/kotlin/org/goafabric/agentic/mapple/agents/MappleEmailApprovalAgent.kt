package org.goafabric.agentic.mapple.agents

import dev.langchain4j.agentic.declarative.HumanInTheLoop
import dev.langchain4j.service.V
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import org.goafabric.agentic.mapple.logic.MappleRunRegistry
import org.jboss.logging.Logger
import java.util.concurrent.CompletableFuture
import java.util.concurrent.ConcurrentHashMap
import java.util.concurrent.TimeUnit
import java.util.concurrent.TimeoutException

/**
 * Last step of the flow: pauses until a human decides in the UI whether the customer reply is emailed.
 * The email is only logged, no SMTP is configured.
 */
@ApplicationScoped
open class MappleEmailApprovalAgent {

    @Inject
    lateinit var registry: MappleRunRegistry

    private val log = Logger.getLogger(MappleEmailApprovalAgent::class.java)
    private val pending = ConcurrentHashMap<String, CompletableFuture<Boolean>>()

    @HumanInTheLoop(
        name = "emailApprovalAgent",
        description = "Asks a human whether the customer reply should be sent by email",
        outputKey = "emailDecision",
    )
    open fun approveEmail(@V("output") output: String): String {
        val runId = registry.currentRunId() ?: return NOT_SENT
        val decision = CompletableFuture<Boolean>()
        pending[runId] = decision
        registry.setApprovalRequest(runId, output)

        val send = try {
            decision.get(TIMEOUT_MINUTES, TimeUnit.MINUTES)
        } catch (e: TimeoutException) {
            false
        } finally {
            pending.remove(runId)
            registry.setApprovalRequest(runId, null)
        }

        if (!send) return NOT_SENT
        log.infof("EMAIL (simulated) to %s%n%s", output.customer(), output.substringAfter("Reply:", output).trim())
        return SENT
    }

    open fun decide(runId: String, send: Boolean): Boolean = pending.remove(runId)?.complete(send) ?: false

    private fun String.customer() =
        lineSequence().map { it.trim() }.firstOrNull { it.startsWith("Customer:") }?.substringAfter(':')?.trim()
            ?: "Mapple customer"

    companion object {
        const val SENT = "SENT"
        const val NOT_SENT = "NOT_SENT"
        private const val TIMEOUT_MINUTES = 2L
    }
}
