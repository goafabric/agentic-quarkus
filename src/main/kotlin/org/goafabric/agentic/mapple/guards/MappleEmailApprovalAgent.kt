package org.goafabric.agentic.mapple.guards

import dev.langchain4j.agentic.declarative.HumanInTheLoop
import dev.langchain4j.service.V
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import org.goafabric.agentic.mapple.logic.MappleEmailApprovalLogic

/**
 * Last step of the flow: pauses until a human decides in the UI whether the customer reply is emailed.
 * The email is only logged, no SMTP is configured.
 */
@ApplicationScoped
open class MappleEmailApprovalAgent {

    @Inject
    private lateinit var mappleEmailApprovalLogic: MappleEmailApprovalLogic

    @HumanInTheLoop(
        name = "emailApprovalAgent",
        description = "Asks a human whether the customer reply should be sent by email",
        outputKey = "emailDecision",
    )
    open fun approveEmail(@V("output") output: String) = mappleEmailApprovalLogic.approveEmail(output)
}

