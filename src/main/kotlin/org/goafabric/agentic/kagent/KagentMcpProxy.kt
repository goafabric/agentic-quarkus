package org.goafabric.agentic.kagent

import io.smallrye.common.annotation.Blocking
import jakarta.enterprise.context.ApplicationScoped
import jakarta.ws.rs.Consumes
import jakarta.ws.rs.POST
import jakarta.ws.rs.Path
import jakarta.ws.rs.core.MediaType
import jakarta.ws.rs.core.Response
import org.eclipse.microprofile.config.inject.ConfigProperty
import java.net.URI
import java.net.http.HttpClient
import java.net.http.HttpRequest
import java.net.http.HttpResponse

/**
 * Same-origin pass-through to the kagent MCP endpoint for the /kagent/ frontend.
 * The kagent controller sends no CORS headers, so the browser cannot call it directly.
 * Requests are forwarded unchanged to `kagent.mcp.url`.
 *
 * kubectl port-forward -n kagent svc/kagent-controller 8083:8083
 */
@Path("/api/kagent/mcp")
@ApplicationScoped
class KagentMcpProxy(
    @ConfigProperty(name = "kagent.mcp.url", defaultValue = "http://localhost:8083/mcp")
    private val kagentMcpUrl: String,
) {

    private val client: HttpClient = HttpClient.newHttpClient()

    @POST
    @Blocking
    @Consumes(MediaType.APPLICATION_JSON)
    fun forward(body: String): Response =
        try {
            val request = HttpRequest.newBuilder(URI.create(kagentMcpUrl))
                .header("Content-Type", MediaType.APPLICATION_JSON)
                .header("Accept", "application/json, text/event-stream")
                .POST(HttpRequest.BodyPublishers.ofString(body))
                .build()
            val reply = client.send(request, HttpResponse.BodyHandlers.ofString())
            Response.status(reply.statusCode())
                .type(reply.headers().firstValue("Content-Type").orElse("text/event-stream"))
                .entity(reply.body())
                .build()
        } catch (e: java.io.IOException) {
            Response.status(Response.Status.BAD_GATEWAY)
                .type(MediaType.TEXT_PLAIN)
                .entity("kagent MCP not reachable at $kagentMcpUrl: ${e.message}")
                .build()
        }
}
