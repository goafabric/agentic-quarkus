package org.goafabric.agentic.mapple.tools.rag

import dev.langchain4j.agent.tool.P
import dev.langchain4j.data.segment.TextSegment
import dev.langchain4j.model.embedding.onnx.bgesmallenv15q.BgeSmallEnV15QuantizedEmbeddingModel
import dev.langchain4j.store.embedding.EmbeddingSearchRequest
import dev.langchain4j.store.embedding.EmbeddingStore
import io.quarkiverse.mcp.server.Tool
import io.quarkus.runtime.StartupEvent
import jakarta.enterprise.context.ApplicationScoped
import jakarta.enterprise.event.Observes
import org.slf4j.Logger
import org.slf4j.LoggerFactory
import java.util.concurrent.CompletableFuture

@ApplicationScoped
class MappleProductCatalogToolRag(
    private val embeddingModel: BgeSmallEnV15QuantizedEmbeddingModel,
    private val store: EmbeddingStore<TextSegment>,
) {

    private val log: Logger = LoggerFactory.getLogger(this.javaClass)

    fun onStart(@Observes ev: StartupEvent) {
        CompletableFuture.runAsync { createEmbeddings() }
    }

    @Tool(name = "searchProductsByRag", description = "Searches the Mapple product catalog for a product mentioned by the customer. " +
          "Returns the closest catalog rows (display name, variant, SKU, aliases). " +
          "The rows are only candidates and are not necessarily a match.")
    fun searchProductsByRag(@P("product name, alias or SKU as written by the customer") query: String): String {
        log.info("Searching product by Rag query: $query")
        val request = EmbeddingSearchRequest.builder()
            .queryEmbedding(embeddingModel.embed(query).content())
            .minScore(0.5)
            .build()
        val rows = store.search(request).matches().map { it.embedded().text() }
        return if (rows.isEmpty()) "No matching product found in the catalog" else rows.joinToString("\n")
    }

    private fun createEmbeddings() {
        val resource = "mapple-returns/catalog/products.txt"
        val segments = (Thread.currentThread().contextClassLoader.getResourceAsStream(resource)
            ?.use { it.bufferedReader().readLines() }
            ?: throw IllegalStateException("Mapple product catalog not found at classpath:$resource"))
            .filter { it.isNotBlank() }.map { TextSegment.from(it.trim()) }
        store.removeAll()
        store.addAll(embeddingModel.embedAll(segments).content(), segments)
    }
}
