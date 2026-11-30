package org.goafabric.agentic.mapple.agents

import dev.langchain4j.data.message.UserMessage
import dev.langchain4j.guardrail.InputGuardrail
import dev.langchain4j.guardrail.InputGuardrailResult
import jakarta.enterprise.context.ApplicationScoped

@ApplicationScoped
class PromptInjectionGuard(private val service: PromptInjectionDetectionService) : InputGuardrail {

    override fun validate(userMessage: UserMessage): InputGuardrailResult? {
        val result: Double = service.isInjection(userMessage.singleText())
        if (result > 0.7) {
            return failure("Prompt injection detected")
        }
        return success()
    }
}