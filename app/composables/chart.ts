import type { ChartOptions, ChartType, ChartTypeRegistry } from "chart.js";

export const useChart = <T extends ChartType = keyof ChartTypeRegistry>({decorator}: {decorator?: (options: ChartOptions<T>) => void}) => {
    const options = computed(() => {
        
    })
}