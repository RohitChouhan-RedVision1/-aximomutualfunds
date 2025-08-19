"use client";

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

import {
    ChartContainer,
    ChartLegend,
    ChartLegendContent,
    ChartTooltip,
    ChartTooltipContent,
} from "@/components/ui/chart";

export function CalculatorReturnChart({ data, title, chartConfig, stackId = "a" }) {
    const barKeys = Object.keys(chartConfig);
    return (
        <Card className="border border-[var(--rv-primary)]">
            <CardHeader>
                <CardTitle>{title} Projected Value</CardTitle>
            </CardHeader>
            <CardContent>
                <ChartContainer config={chartConfig} className="h-full w-full">
                    <BarChart
                        accessibilityLayer
                        data={data}
                        height={200}
                    >
                        <CartesianGrid vertical={false} />
                        <XAxis
                            dataKey="year"
                            tickLine={false}
                            tickMargin={10}
                            axisLine={false}
                        />
                        <YAxis />
                        <ChartTooltip content={<ChartTooltipContent hideLabel />} />
                        <ChartLegend content={<ChartLegendContent />} />
                        {barKeys.map((key, index) => (
                            <Bar
                                key={key}
                                dataKey={key}
                                stackId={stackId}
                                fill={chartConfig[key].color}
                                radius={
                                    index === 0
                                        ? [0, 0, 4, 4]
                                        : index === barKeys.length - 1
                                        ? [4, 4, 0, 0]
                                        : [0, 0, 0, 0]
                                }
                            />
                        ))}
                    </BarChart>
                </ChartContainer>
            </CardContent>
        </Card>
    );
}
