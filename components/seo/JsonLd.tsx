/** Inyecta datos estructurados (schema.org) como JSON-LD. */
export function JsonLd({ data }: { data: object | object[] }) {
    return (
        <script
            type="application/ld+json"
            // Escapa "<" para que el contenido no pueda cerrar el <script>.
            dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
        />
    );
}
