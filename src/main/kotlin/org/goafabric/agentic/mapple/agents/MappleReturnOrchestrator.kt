package org.goafabric.agentic.mapple.agents

import dev.langchain4j.agentic.declarative.SequenceAgent
import dev.langchain4j.service.V
import org.goafabric.agentic.mapple.guards.MappleEmailApprovalAgent

interface MappleReturnOrchestrator {
    @SequenceAgent(outputKey = "output",
        description = "Orchestrates the Mapple guarantee return flow (intake, guarantee, output, email approval)",
        subAgents = [MappleIntakeAgent::class,
            MappleGuaranteeAgent::class,
            MappleOutputAgent::class,
            MappleEmailApprovalAgent::class])
    fun execute(@V("customerCase") customerCase: String): String

}
