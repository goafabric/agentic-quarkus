package org.goafabric.agentic.mapple.agents.rag

import dev.langchain4j.data.segment.TextSegment
import dev.langchain4j.model.embedding.onnx.bgesmallenv15q.BgeSmallEnV15QuantizedEmbeddingModel
import dev.langchain4j.store.embedding.EmbeddingStore
import dev.langchain4j.store.embedding.inmemory.InMemoryEmbeddingStore
import dev.langchain4j.store.embedding.pgvector.PgVectorEmbeddingStore
import jakarta.enterprise.context.ApplicationScoped
import jakarta.enterprise.inject.Produces
import org.eclipse.microprofile.config.inject.ConfigProperty
import org.postgresql.ds.PGSimpleDataSource

@ApplicationScoped
class ProductEmbeddingStoreConfiguration {

    @Produces
    @ApplicationScoped
    fun productEmbeddingStore(
        embeddingModel: BgeSmallEnV15QuantizedEmbeddingModel,
        @ConfigProperty(name = "agentic.rag.store") store: String,
        @ConfigProperty(name = "agentic.rag.jdbc-url") jdbcUrl: String,
    ): EmbeddingStore<TextSegment> = when (store) {
        "memory" -> InMemoryEmbeddingStore()
        "pgvector" -> PgVectorEmbeddingStore.datasourceBuilder()
            .datasource(PGSimpleDataSource().apply { setUrl(jdbcUrl) })
            .table("mapple_products").dimension(embeddingModel.dimension()).build()
        else -> throw IllegalArgumentException("Unknown agentic.rag.store '$store', expected memory or pgvector")
    }
}
