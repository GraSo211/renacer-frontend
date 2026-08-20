import Link from "next/link";
import { Fragment } from "react";
import { IoChevronForward } from "react-icons/io5";

export interface Crumb {
    label: string;
    href?: string;
}

interface BreadcrumbsProps {
    items: Crumb[];
}

export function Breadcrumbs({ items }: BreadcrumbsProps) {
    return (
        <nav aria-label="Miga de pan" className="mb-4">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-ink-soft">
                {items.map((item, index) => {
                    const isLast = index === items.length - 1;
                    return (
                        <Fragment key={`${item.label}-${index}`}>
                            {index > 0 && <IoChevronForward size={14} className="text-ink-soft/40" aria-hidden="true" />}
                            <li>
                                {isLast || !item.href ? (
                                    <span className={isLast ? "font-semibold text-ink" : "text-ink-soft"} aria-current={isLast ? "page" : undefined}>
                                        {item.label}
                                    </span>
                                ) : (
                                    <Link href={item.href} className="transition-colors hover:text-amber-600">
                                        {item.label}
                                    </Link>
                                )}
                            </li>
                        </Fragment>
                    );
                })}
            </ol>
        </nav>
    );
}
