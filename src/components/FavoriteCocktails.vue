<template>
  <div>
    <h1>Test połączenia</h1>
    <div v-if="isLoading" style="color: orange;">Ładowanie...</div>
    <div v-else-if="data" style="color: green;">{{ data }}</div>
  </div>
</template>

<script>
import { useQuery } from '@tanstack/vue-query';

export default ({
  name: 'TestComponent',
  setup() {
    // 1. Funkcja fetch
    const fetchTest = async () => {
      const response = await fetch('https://cocktails.solvro.pl/api/v1/cocktails');
      if (!response.ok) throw new Error('Błąd');
      return response.json();
    };

    // 2. Vue Query
    const { data, isLoading, isError, error } = useQuery({
      queryKey: ['test-cocktails'],
      queryFn: fetchTest,
    });

    // 3. W starym zapisie MUSIMY zwrócić zmienne, żeby template je widział
    return {
      data,
      isLoading,
      isError,
      error
    };
  },
});
</script>