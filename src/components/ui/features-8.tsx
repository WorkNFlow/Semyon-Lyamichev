import { Card, CardContent } from '@/components/ui/card'
import { Brain, Target, Clock } from 'lucide-react'

export function Features() {
    return (
        <section className="min-h-screen flex flex-col justify-center bg-gray-50 py-16 md:py-24 dark:bg-transparent">
            <div className="mx-auto max-w-6xl px-4 w-full">
                <div className="relative">
                    {/* Header */}
                    <div className="text-center mb-12 space-y-4">
                        <h2 className="text-3xl md:text-5xl font-bold text-foreground">
                            Один навык
                        </h2>
                        <p className="text-muted-foreground text-lg max-w-3xl mx-auto leading-relaxed">
                            Не нужно становиться программистом. Нужно научиться управлять ИИ
                        </p>
                    </div>

                    <div className="relative z-10 grid grid-cols-6 gap-3">
                        {/* Main text: big card spanning all columns */}
                        <Card className="relative col-span-full overflow-hidden">
                            <CardContent className="p-8 sm:p-10">
                                <div className="space-y-4">
                                    <p className="text-foreground text-lg sm:text-xl leading-relaxed font-medium">
                                        Разница между сайтом, который ломается, и сайтом, который работает — не в том, кто его писал. А в том, кто им руководил.
                                    </p>
                                    <p className="text-muted-foreground text-base sm:text-lg leading-relaxed">
                                        На курсе ты научишься мыслить как руководитель проекта: планировать до того, как начать, ставить ИИ чёткие задачи и проверять результат. Этого достаточно, чтобы создавать профессиональные проекты — даже без опыта в разработке.
                                    </p>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Three smaller cards side-by-side */}
                        {/* Point 1 */}
                        <Card className="relative col-span-full md:col-span-2 overflow-hidden">
                            <CardContent className="pt-6 h-full flex flex-col justify-between">
                                <div className="space-y-4">
                                    <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                                        <Brain className="w-6 h-6" />
                                    </div>
                                    <h3 className="text-xl font-semibold text-foreground">Понимание, а не код</h3>
                                    <p className="text-muted-foreground text-sm leading-relaxed">
                                        Ты не будешь учить синтаксис и зубрить правила. Только то, что реально нужно, чтобы уверенно работать с ИИ.
                                    </p>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Point 2 */}
                        <Card className="relative col-span-full md:col-span-2 overflow-hidden">
                            <CardContent className="pt-6 h-full flex flex-col justify-between">
                                <div className="space-y-4">
                                    <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                                        <Target className="w-6 h-6" />
                                    </div>
                                    <h3 className="text-xl font-semibold text-foreground">Конкретный результат</h3>
                                    <p className="text-muted-foreground text-sm leading-relaxed">
                                        К концу курса у тебя будут все необходимые знания, чтобы запустить свой собственный сайт. Абсолютно уникальный, именно для тебя
                                    </p>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Point 3 */}
                        <Card className="relative col-span-full md:col-span-2 overflow-hidden">
                            <CardContent className="pt-6 h-full flex flex-col justify-between">
                                <div className="space-y-4">
                                    <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                                        <Clock className="w-6 h-6" />
                                    </div>
                                    <h3 className="text-xl font-semibold text-foreground">Навык, который не устареет</h3>
                                    <p className="text-muted-foreground text-sm leading-relaxed">
                                        Инструменты меняются. Но умение чётко мыслить, планировать и управлять процессом — останется с тобой независимо от того, какой ИИ будет через год.
                                    </p>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </section>
    )
}
