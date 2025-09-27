<template>
  <div class="container">
    <h1>Gestión de Pólizas de Seguros</h1>

    <!-- FORMULARIO CREAR PÓLIZA -->
    <form @submit.prevent="crearPoliza">
      <input v-model="numeroPoliza" type="text" placeholder="Número de Póliza" required />
      
      <select v-model="tipoSeguro" required>
        <option disabled value="">Seleccione un tipo de seguro</option>
        <option>Auto</option>
        <option>Vida</option>
        <option>Hogar</option>
        <option>Salud</option>
      </select>
      
      <input v-model="titular" type="text" placeholder="Titular" required />
      <input v-model="monto" type="number" placeholder="Monto" required />
      
      <button type="submit">Guardar</button>
    </form>

    <!-- LISTADO DE PÓLIZAS -->
    <h2>Pólizas Registradas</h2>
    <ul>
      <li v-for="p in polizas" :key="p._id">
        {{ p.numeroPoliza }} - {{ p.tipoSeguro }} - {{ p.titular }} - L.{{ p.monto }}
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import axios from "axios";

// Variables reactivas
const numeroPoliza = ref("");
const tipoSeguro = ref("");
const titular = ref("");
const monto = ref("");
const polizas = ref([]);

// URL de tu backend (puedes usar import.meta.env.VITE_API_URL)
const API_URL = "http://localhost:3000/polizas";

// Cargar pólizas al iniciar
const cargarPolizas = async () => {
  const res = await axios.get(API_URL);
  polizas.value = res.data;
};

// Crear una nueva póliza
const crearPoliza = async () => {
  await axios.post(API_URL, {
    numeroPoliza: numeroPoliza.value,
    tipoSeguro: tipoSeguro.value,
    titular: titular.value,
    monto: monto.value,
  });

  // Resetear formulario
  numeroPoliza.value = "";
  tipoSeguro.value = "";
  titular.value = "";
  monto.value = "";

  // Volver a cargar la lista
  await cargarPolizas();
};

// Ejecutar al montar el componente
onMounted(cargarPolizas);
</script>

<style>
.container {
  max-width: 500px;
  margin: 50px auto;
  text-align: center; 
}

ul {
  list-style-type: disc;   
  padding-left: 20px;      
  text-align: left;        
}
input, select {
  display: block;
  width: 100%;
  margin: 8px 0;
  padding: 8px;
}
button {
  padding: 10px 15px;
  background: #42b883;
  color: white;
  border: none;
  cursor: pointer;
}
</style>
