package org.goafabric.agentic.mapple.logic

import dev.langchain4j.service.V
import jakarta.enterprise.context.ApplicationScoped
import java.util.concurrent.CompletableFuture
import java.util.concurrent.ConcurrentHashMap
import java.util.concurrent.TimeUnit
import java.util.concurrent.TimeoutException
import kotlin.collections.set

@ApplicationScoped
class MappleEmailApprovalLogic(private val registry: MappleRunRegistry) {

    private val pending = ConcurrentHashMap<String, CompletableFuture<Boolean>>()

    private val SENT = "SENT"
    private val NOT_SENT = "NOT_SENT"
    private val TIMEOUT_MINUTES = 2L

    open fun approveEmail(@V("output") output: String): String {
        val runId = registry.currentRunId() ?: return NOT_SENT
        val decision = CompletableFuture<Boolean>()
        pending[runId] = decision
        registry.setApprovalRequest(runId, output)

        val send = try {
            decision.get(TIMEOUT_MINUTES, TimeUnit.MINUTES)
        } catch (_: TimeoutException) {
            false
        } finally {
            pending.remove(runId)
            registry.setApprovalRequest(runId, null)
        }
        return if (send) SENT else NOT_SENT
    }

    open fun decide(runId: String, send: Boolean): Boolean = pending.remove(runId)?.complete(send) ?: false
}