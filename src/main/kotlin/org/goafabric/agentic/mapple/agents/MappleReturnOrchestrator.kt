package org.goafabric.agentic.mapple.agents

import dev.langchain4j.agentic.declarative.SequenceAgent
import dev.langchain4j.service.V
import org.goafabric.agentic.mapple.guards.MappleEmailApprovalAgent

interface MappleReturnOrchestrator {
    @SequenceAgent(outputKey = "output",
        description = "Orchestrates the Mapple warranty return flow (intake, warranty, output, email approval)",
        subAgents = [MappleIntakeAgent::class,
            MappleWarrantyAgent::class,
            MappleOutputAgent::class,
            MappleEmailApprovalAgent::class])
    fun execute(@V("customerCase") customerCase: String): String

}
