"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { IoArrowDown, IoArrowUp, IoAdd, IoPencil, IoTrashOutline } from "react-icons/io5";

import type { Faq, FaqInput } from "@/types/faq";
import { groupBySection } from "@/lib/faq";
import { saveFaq } from "@/actions/faqs/saveFaq";
import { deleteFaq } from "@/actions/faqs/deleteFaq";
import { reorderFaqs } from "@/actions/faqs/reorderFaqs";
import { FaqAnswer } from "@/components/faqComponents/FaqAnswer";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { Input } from "@/components/ui/Input";

type Editing = { kind: "new"; section: string } | { kind: "edit"; id: number } | null;

const iconButton =
    "grid h-9 w-9 place-content-center rounded-full text-ink-soft transition-colors hover:bg-cream-200 hover:text-ink disabled:opacity-30 disabled:hover:bg-transparent focus-visible:outline-2 focus-visible:outline-amber-400";

function swap<T>(list: T[], a: number, b: number): T[] {
    const copy = [...list];
    [copy[a], copy[b]] = [copy[b], copy[a]];
    return copy;
}

export function FaqManager({ initialFaqs }: { initialFaqs: Faq[] }) {
    const [faqs, setFaqs] = useState(initialFaqs);
    const [editing, setEditing] = useState<Editing>(null);
    const [message, setMessage] = useState("");
    const [isPending, startTransition] = useTransition();

    const sections = groupBySection(faqs);
    const sectionNames = sections.map((s) => s.title);

    /** Aplica el nuevo orden al instante y lo guarda; si falla, vuelve atrás. */
    const applyOrder = (ordered: Faq[]) => {
        const previous = faqs;
        setFaqs(ordered);
        setMessage("");
        startTransition(async () => {
            const res = await reorderFaqs(ordered.map((f) => f.id));
            if (res.ok) {
                setFaqs(res.data);
            } else {
                setFaqs(previous);
                setMessage(res.message);
            }
        });
    };

    const moveSection = (index: number, dir: -1 | 1) => {
        applyOrder(swap(sections, index, index + dir).flatMap((s) => s.faqs));
    };

    const moveFaq = (sectionIndex: number, faqIndex: number, dir: -1 | 1) => {
        const updated = sections.map((s, i) => (i === sectionIndex ? { ...s, faqs: swap(s.faqs, faqIndex, faqIndex + dir) } : s));
        applyOrder(updated.flatMap((s) => s.faqs));
    };

    const remove = (faq: Faq) => {
        if (!confirm(`¿Borrar la pregunta «${faq.question}»?`)) return;
        setMessage("");
        startTransition(async () => {
            const res = await deleteFaq(faq.id);
            if (res.ok) {
                setFaqs((list) => list.filter((f) => f.id !== faq.id));
                if (editing?.kind === "edit" && editing.id === faq.id) setEditing(null);
            } else {
                setMessage(res.message);
            }
        });
    };

    const onSaved = (saved: Faq) => {
        setFaqs((list) => (list.some((f) => f.id === saved.id) ? list.map((f) => (f.id === saved.id ? saved : f)) : [...list, saved]));
        setEditing(null);
        setMessage("Pregunta guardada.");
    };

    return (
        <div className="flex flex-col gap-6">
            <div className="flex flex-wrap items-center gap-3">
                <Button type="button" onClick={() => setEditing({ kind: "new", section: "" })} disabled={editing?.kind === "new"}>
                    <IoAdd size={20} aria-hidden="true" /> Nueva pregunta
                </Button>
                <a href="/preguntas-frecuentes" target="_blank" className="text-sm font-medium text-amber-300 hover:underline">
                    Ver página pública ↗
                </a>
                <p role="status" aria-live="polite" className="text-sm font-semibold text-ink">
                    {isPending ? "Guardando…" : message}
                </p>
            </div>

            {editing?.kind === "new" && editing.section === "" && (
                <FaqForm sectionNames={sectionNames} defaults={{ section: "", question: "", answer: "" }} onSaved={onSaved} onCancel={() => setEditing(null)} />
            )}

            {sections.length === 0 && editing === null && (
                <p className="rounded-card border border-cream-200 bg-night-card p-6 text-center text-ink-soft">
                    Todavía no hay preguntas. Creá la primera con «Nueva pregunta».
                </p>
            )}

            {sections.map((section, sIndex) => (
                <section key={section.title} className="rounded-card border border-cream-200 bg-night-card p-4 shadow-soft">
                    <header className="mb-3 flex flex-wrap items-center gap-2">
                        <h2 className="flex-1 font-serif text-2xl text-ink">{section.title}</h2>
                        <button
                            type="button"
                            className={iconButton}
                            onClick={() => moveSection(sIndex, -1)}
                            disabled={isPending || sIndex === 0}
                            aria-label={`Subir la sección ${section.title}`}
                            title="Subir sección"
                        >
                            <IoArrowUp size={18} />
                        </button>
                        <button
                            type="button"
                            className={iconButton}
                            onClick={() => moveSection(sIndex, 1)}
                            disabled={isPending || sIndex === sections.length - 1}
                            aria-label={`Bajar la sección ${section.title}`}
                            title="Bajar sección"
                        >
                            <IoArrowDown size={18} />
                        </button>
                        <Button type="button" variant="ghost" size="sm" onClick={() => setEditing({ kind: "new", section: section.title })}>
                            <IoAdd size={18} aria-hidden="true" /> Agregar acá
                        </Button>
                    </header>

                    <ol className="flex flex-col gap-2">
                        {section.faqs.map((faq, fIndex) =>
                            editing?.kind === "edit" && editing.id === faq.id ? (
                                <li key={faq.id}>
                                    <FaqForm
                                        id={faq.id}
                                        sectionNames={sectionNames}
                                        defaults={{ section: faq.section, question: faq.question, answer: faq.answer }}
                                        onSaved={onSaved}
                                        onCancel={() => setEditing(null)}
                                    />
                                </li>
                            ) : (
                                <li key={faq.id} className="flex gap-3 rounded-xl border border-cream-200 bg-cream-100 p-3">
                                    <div className="flex flex-col">
                                        <button
                                            type="button"
                                            className={iconButton}
                                            onClick={() => moveFaq(sIndex, fIndex, -1)}
                                            disabled={isPending || fIndex === 0}
                                            aria-label={`Subir «${faq.question}»`}
                                            title="Subir"
                                        >
                                            <IoArrowUp size={16} />
                                        </button>
                                        <button
                                            type="button"
                                            className={iconButton}
                                            onClick={() => moveFaq(sIndex, fIndex, 1)}
                                            disabled={isPending || fIndex === section.faqs.length - 1}
                                            aria-label={`Bajar «${faq.question}»`}
                                            title="Bajar"
                                        >
                                            <IoArrowDown size={16} />
                                        </button>
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <p className="font-semibold text-ink">{faq.question}</p>
                                        <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                                            <FaqAnswer answer={faq.answer} />
                                        </p>
                                    </div>
                                    <div className="flex shrink-0 items-start gap-1">
                                        <button
                                            type="button"
                                            className={iconButton}
                                            onClick={() => setEditing({ kind: "edit", id: faq.id })}
                                            disabled={isPending}
                                            aria-label={`Editar «${faq.question}»`}
                                            title="Editar"
                                        >
                                            <IoPencil size={16} />
                                        </button>
                                        <button
                                            type="button"
                                            className={`${iconButton} hover:text-terracotta-500`}
                                            onClick={() => remove(faq)}
                                            disabled={isPending}
                                            aria-label={`Borrar «${faq.question}»`}
                                            title="Borrar"
                                        >
                                            <IoTrashOutline size={16} />
                                        </button>
                                    </div>
                                </li>
                            )
                        )}
                    </ol>

                    {editing?.kind === "new" && editing.section === section.title && (
                        <div className="mt-3">
                            <FaqForm
                                sectionNames={sectionNames}
                                defaults={{ section: section.title, question: "", answer: "" }}
                                onSaved={onSaved}
                                onCancel={() => setEditing(null)}
                            />
                        </div>
                    )}
                </section>
            ))}
        </div>
    );
}

interface FaqFormProps {
    id?: number;
    defaults: FaqInput;
    sectionNames: string[];
    onSaved: (faq: Faq) => void;
    onCancel: () => void;
}

function FaqForm({ id, defaults, sectionNames, onSaved, onCancel }: FaqFormProps) {
    const [error, setError] = useState("");
    const {
        register,
        handleSubmit,
        formState: { isValid, isSubmitting },
    } = useForm<FaqInput>({ defaultValues: defaults, mode: "onChange" });

    const prefix = `faq-${id ?? "new"}-${defaults.section || "x"}`;

    const onSubmit = async (data: FaqInput) => {
        setError("");
        const res = await saveFaq(data, id);
        if (res.ok) onSaved(res.data);
        else setError(res.message);
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4 rounded-xl border border-amber-400/40 bg-cream-100 p-4">
            <Field label="Sección" htmlFor={`${prefix}-section`} required hint="Elegí una existente o escribí una nueva. Las secciones nuevas aparecen al final.">
                <Input id={`${prefix}-section`} list={`${prefix}-sections`} maxLength={80} {...register("section", { required: true, validate: (v) => v.trim() !== "" })} />
                <datalist id={`${prefix}-sections`}>
                    {sectionNames.map((name) => (
                        <option key={name} value={name} />
                    ))}
                </datalist>
            </Field>
            <Field label="Pregunta" htmlFor={`${prefix}-question`} required>
                <Input id={`${prefix}-question`} maxLength={255} {...register("question", { required: true, validate: (v) => v.trim() !== "" })} />
            </Field>
            <Field
                label="Respuesta"
                htmlFor={`${prefix}-answer`}
                required
                hint="Para agregar un enlace escribí [texto](/ruta), por ejemplo [Aromas](/aromas) o [WhatsApp](https://wa.me/549...)."
            >
                <textarea
                    id={`${prefix}-answer`}
                    rows={4}
                    maxLength={5000}
                    className="w-full rounded-lg border border-cream-300 bg-cream-50 px-4 py-3 text-ink focus-visible:outline-2 focus-visible:outline-amber-400"
                    {...register("answer", { required: true, validate: (v) => v.trim() !== "" })}
                ></textarea>
            </Field>
            <div className="flex flex-wrap items-center gap-3">
                <Button type="submit" size="sm" disabled={!isValid} loading={isSubmitting}>
                    Guardar
                </Button>
                <Button type="button" size="sm" variant="ghost" onClick={onCancel}>
                    Cancelar
                </Button>
                {error && (
                    <p role="alert" className="text-sm font-medium text-terracotta-600">
                        {error}
                    </p>
                )}
            </div>
        </form>
    );
}
