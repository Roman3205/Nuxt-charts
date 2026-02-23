<template>
  <div class="w-1/2 h-1/2">
    <!-- {{ headers }} -->
    <!-- <Radar id="my-chart-id" :data="radarData" :options="radarOptions" /> -->
    <button @click="test">click</button>
    <Line :data="lineData" :options="{color: 'orange'}" />
  </div>
</template>

<script lang="ts" setup>
import { Bar, Radar, Line } from 'vue-chartjs'
import { Chart as ChartJS, Title, Tooltip, Legend, BarElement, RadarController, CategoryScale, PointElement, LineElement,  RadialLinearScale, LinearScale , Filler} from 'chart.js'
import type {ChartOptions} from 'chart.js'
ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale, RadarController,PointElement,LineElement, RadialLinearScale, Filler)
const t = useResponseHeader('X-Header')
t.value = 'BEARER'
const headers = useState('headers', () => useRequestHeaders())

const data = ref([40, 20, 12])
const chartData = computed(() => {
  return {
    labels: [ 'January', 'February', 'March' ],
    datasets: [ { data: data.value, label: 'Data One',
    backgroundColor: '#f87979' } ]
  }
})
const chartOptions: ChartOptions = {
  responsive: true,
  backgroundColor: 'orange'
}
const labels = [    'Eating',
    'Drinking',
    'Sleeping',
    'Designing',
    'Coding',
    'Cycling',
    'Running']
const lineData = {
  labels: labels,
  datasets: [{
    label: 'My First Dataset',
    data: [65, 59, 80, 81, 56, 55, 40],
    fill: true,
    borderColor: 'rgb(75, 192, 192)',
    tension: 0.1,
    backgroundColor: 'rgba(75,192,192,0.4)',
  }]
};

const radarData = {
  labels: [
    'Eating',
    'Drinking',
    'Sleeping',
    'Designing',
    'Coding',
    'Cycling',
    'Running'
  ],
  datasets: [
    {
      label: 'My First dataset',
      backgroundColor: 'rgba(179,181,198,0.4)',
      borderColor: 'rgba(179,181,198,1)',
      pointBackgroundColor: 'rgba(179,181,198,1)',
      pointBorderColor: '#fff',
      pointHoverBackgroundColor: '#fff',
      pointHoverBorderColor: 'rgba(179,181,198,1)',
      data: [65, 59, 90, 81, 56, 55, 40]
    },
    {
      label: 'My Second dataset',
      backgroundColor: 'rgba(255,99,132,0.4)',
      borderColor: 'rgba(255,99,132,1)',
      pointBackgroundColor: 'rgba(255,99,132,1)',
      pointBorderColor: '#fff',
      pointHoverBackgroundColor: '#fff',
      pointHoverBorderColor: 'rgba(255,99,132,1)',
      data: [28, 48, 40, 19, 96, 27, 100]
    }
  ]
}

const radarOptions: ChartOptions = {
  plugins: {
    tooltip: {
      titleColor:'orange',
      bodyColor: 'yellow',
      footerColor: 'blue'
    },
    
  },
  color: 'orange',
  backgroundColor: 'orange'
}

const test = () => {
  data.value = [Math.floor(Math.random() * 100), Math.floor(Math.random() * 100), Math.floor(Math.random() * 100)]
}
</script>

<style scoped>

</style>