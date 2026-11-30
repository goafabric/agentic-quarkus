package org.goafabric.agentic.mapple.agents.rag

import dev.langchain4j.data.segment.TextSegment
import dev.langchain4j.model.embedding.onnx.bgesmallenv15q.BgeSmallEnV15QuantizedEmbeddingModel
import dev.langchain4j.store.embedding.EmbeddingStore
import dev.langchain4j.store.embedding.inmemory.InMemoryEmbeddingStore
import dev.langchain4j.store.embedding.pgvector.PgVectorEmbeddingStore
import jakarta.enterprise.context.ApplicationScoped
import jakarta.enterprise.inject.Produces
import org.eclipse.microprofile.config.inject.ConfigProperty

@ApplicationScoped
class ProductEmbeddingStoreConfiguration {

    @Produces
    @ApplicationScoped
    fun productEmbeddingStore(
        embeddingModel: BgeSmallEnV15QuantizedEmbeddingModel,
        @ConfigProperty(name = "agentic.rag.store", defaultValue = "memory") store: String,
        @ConfigProperty(name = "agentic.rag.pgvector.host", defaultValue = "localhost") host: String,
        @ConfigProperty(name = "agentic.rag.pgvector.port", defaultValue = "5432") port: Int,
        @ConfigProperty(name = "agentic.rag.pgvector.database", defaultValue = "agentic") database: String,
        @ConfigProperty(name = "agentic.rag.pgvector.user", defaultValue = "postgres") user: String,
        @ConfigProperty(name = "agentic.rag.pgvector.password", defaultValue = "postgres") password: String,
    ): EmbeddingStore<TextSegment> = when (store) {
        "memory" -> InMemoryEmbeddingStore()
        "pgvector" -> PgVectorEmbeddingStore.builder()
            .host(host).port(port).database(database).user(user).password(password)
            .table("mapple_products").dimension(embeddingModel.dimension())
            .build()
        else -> throw IllegalArgumentException("Unknown agentic.rag.store '$store', expected memory or pgvector")
    }
}
