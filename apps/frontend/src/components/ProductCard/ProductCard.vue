<template>
  <article class="product-card p-card">
    <div class="product-card__media">
      <img class="product-card__image" :src="product.image" :alt="`Imagen de ${product.name}`" />
    </div>
    <div class="product-card__body">
      <h3 class="product-card__title">{{ product.name }}</h3>
      <p class="product-card__category">{{ product.category }}</p>
      <p class="product-card__price">€ {{ product.price }}</p>
      <div class="product-card__actions">
        <button 
          class="product-card__button product-card__button--primary" 
          @click="showDetails = true"
          :aria-label="`Ver detalles de ${product.name}`"
        >
          Ver
        </button>
        <button 
          class="product-card__button product-card__button--danger" 
          @click="onDelete"
          :aria-label="`Eliminar ${product.name}`"
        >
          <i class="pi pi-trash"></i>
        </button>
      </div>
    </div>
  </article>

  <Dialog 
    v-model:visible="showDetails" 
    :header="product.name" 
    :modal="true"
    :style="{ width: '450px' }"
  >
    <div class="product-details">
      <img 
        v-if="product.image" 
        :src="product.image" 
        :alt="`Imagen de ${product.name}`"
        class="product-details__image"
      />
      <div class="product-details__info">
        <div class="product-details__row">
          <span class="product-details__label">Categoría:</span>
          <span class="product-details__value">{{ product.category }}</span>
        </div>
        <div class="product-details__row">
          <span class="product-details__label">Precio:</span>
          <span class="product-details__value">€ {{ product.price }}</span>
        </div>
        <div class="product-details__row">
          <span class="product-details__label">ID:</span>
          <span class="product-details__value">{{ product.id }}</span>
        </div>
      </div>
    </div>
  </Dialog>
</template>

<script setup>
import { ref } from 'vue'
import Dialog from 'primevue/dialog'
import { useConfirm } from 'primevue/useconfirm'
import { useProductsStore } from '../../stores/products'

const props = defineProps({ product: { type: Object, required: true } })
const confirm = useConfirm()
const productsStore = useProductsStore()
const showDetails = ref(false)

function onDelete() {
  confirm.require({
    message: `¿Estás seguro de que deseas eliminar "${props.product.name}"?`,
    header: 'Confirmar eliminación',
    icon: 'pi pi-exclamation-triangle',
    acceptLabel: 'Sí, eliminar',
    rejectLabel: 'Cancelar',
    acceptClass: 'p-button-danger',
    accept: async () => {
      try {
        await productsStore.deleteProduct(props.product.id)
      } catch (error) {
        console.error('Error deleting product:', error)
      }
    }
  })
}
</script>

<style lang="scss" scoped>
@use './ProductCard.scss';
</style>

