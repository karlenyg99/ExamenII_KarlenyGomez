<template>
  <div class="p-4">
    <h1>Gestión de Usuarios</h1>

    <form @submit.prevent="crearUsuario">
      <input v-model="nuevo.nombre" placeholder="Nombre" />
      <input v-model="nuevo.edad" placeholder="Edad" />
      <button type="submit">Agregar</button>
    </form>

    <ul>
      <li v-for="u in usuarios" :key="u._id">
        {{ u.nombre }} - {{ u.edad }}
        <button @click="eliminarUsuario(u._id)">Eliminar</button>
      </li>
    </ul>
  </div>
</template>

<script>
import axios from "axios";
export default {
  data() {
    return {
      usuarios: [],
      nuevo: { nombre: "", edad: "" },
    };
  },
  methods: {
    async obtenerUsuarios() {
      const res = await axios.get("http://localhost:3000/usuarios");
      this.usuarios = res.data;
    },
    async crearUsuario() {
      await axios.post("http://localhost:3000/usuarios", this.nuevo);
      this.nuevo = { nombre: "", edad: "" };
      this.obtenerUsuarios();
    },
    async eliminarUsuario(id) {
      await axios.delete(`http://localhost:3000/usuarios/${id}`);
      this.obtenerUsuarios();
    },
  },
  mounted() {
    this.obtenerUsuarios();
  },
};
</script>
