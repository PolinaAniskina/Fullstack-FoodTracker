import { useEffect, useState } from 'react';
import { Container, Title, SimpleGrid, Loader, Center, Text, Alert } from '@mantine/core';
import { IconAlertCircle, IconSoup } from '@tabler/icons-react';
import { apiClient } from '../shared/api/client';
import type { Meal } from '../entities/meal/model';
import { MealCard } from '../entities/meal/MealCard';

export function DiaryPage() {
    const [meals, setMeals] = useState<Meal[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // Загрузка данных при монтировании компонента
    useEffect(() => {
        fetchMeals();
    }, []);

    const fetchMeals = async () => {
        try {
            setLoading(true);
            // Временный костыль: используем user_id=1, пока нет авторизации
            const response = await apiClient.get<Meal[]>('/meals/user/1');
            setMeals(response.data);
            setError(null);
        } catch (err) {
            setError('Не удалось загрузить данные. Проверьте, запущен ли бэкенд.');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: number) => {
        try {
            await apiClient.delete(`/meals/${id}`);
            // Удаляем из локального стейта, чтобы не делать повторный запрос
            setMeals((prev) => prev.filter((meal) => meal.id !== id));
        } catch (err) {
            alert('Ошибка при удалении');
        }
    };

    // Состояние загрузки
    if (loading) return <Center h={400}><Loader color="blue" /></Center>;

    // Состояние ошибки
    if (error) return (
        <Container mt="xl">
            <Alert icon={<IconAlertCircle size="1rem" />} title="Ошибка!" color="red">
                {error}
            </Alert>
        </Container>
    );

    return (
        <Container>
            <Title order={2} mb="md">Мой дневник на сегодня</Title>

            {/* Состояние пустого списка */}
            {meals.length === 0 ? (
                <Center h={200}>
                    <div style={{ textAlign: 'center' }}>
                        <IconSoup size={48} color="gray" />
                        <Text c="dimmed" mt="md">Вы еще ничего не добавили. Пора перекусить!</Text>
                    </div>
                </Center>
            ) : (
                <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }}>
                    {meals.map((meal) => (
                        <MealCard key={meal.id} meal={meal} onDelete={handleDelete} />
                    ))}
                </SimpleGrid>
            )}
        </Container>
    );
}