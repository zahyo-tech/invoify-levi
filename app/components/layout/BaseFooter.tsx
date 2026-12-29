"use client";

import { useTranslationContext } from "@/contexts/TranslationContext";

// Next Intl
import { Link } from "@/i18n/navigation";

// Variables
import { AUTHOR_GITHUB } from "@/lib/variables";
import { BRAND_CONFIG } from "@/custom/brand";

const BaseFooter = () => {
    const { _t } = useTranslationContext();

    return (
        // pb clears the sticky MobileActionBar, which only renders below xl
        <footer className="border-t border-border">
            <div className="container flex flex-col items-center justify-between gap-2 py-6 pb-28 text-sm text-muted-foreground sm:flex-row xl:pb-6">
                <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    {BRAND_CONFIG.footer.label ? (
                        <span>
                            {BRAND_CONFIG.footer.url ? (
                                <a
                                    href={BRAND_CONFIG.footer.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="font-medium text-foreground underline underline-offset-4 transition-colors hover:text-primary"
                                >
                                    {BRAND_CONFIG.footer.label}
                                </a>
                            ) : (
                                <span className="font-medium text-foreground">
                                    {BRAND_CONFIG.footer.label}
                                </span>
                            )}
                            {BRAND_CONFIG.footer.showUpstreamCredit ? " · " : null}
                        </span>
                    ) : null}
                    {BRAND_CONFIG.footer.showUpstreamCredit ? (
                        <span>
                            {_t("footer.developedBy")}{" "}
                            <a
                                href={AUTHOR_GITHUB}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-medium text-foreground underline underline-offset-4 transition-colors hover:text-primary"
                            >
                                Ali Abbasov
                            </a>
                        </span>
                    ) : null}
                </p>

                <nav>
                    <Link
                        href="/guide"
                        className="font-medium text-foreground underline underline-offset-4 transition-colors hover:text-primary"
                    >
                        {_t("footer.guide")}
                    </Link>
                </nav>
            </div>
        </footer>
    );
};

export default BaseFooter;
