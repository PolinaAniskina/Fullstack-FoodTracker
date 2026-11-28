import { Container, Title, SimpleGrid, Card, Image, Text, Badge, Group } from '@mantine/core';
import type { Meal } from '../types';

const mockMeals: Meal[] = [
    { id: '1', title: 'Овсянка с ягодами', calories: 350, protein: 12, fat: 8, carbs: 55, time: '08:30', imageUrl: '/images/oatmeal.jpeg' },
    { id: '2', title: 'Куриная грудка с рисом', calories: 550, protein: 40, fat: 10, carbs: 60, time: '13:00', imageUrl: '/images/rice and chicken.jpeg' },
];

export function DiaryPage() {
    return (
        <Container>
            <Title order={2} mb="md">Мой дневник на сегодня</Title>
            <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }}>
                {mockMeals.map((meal) => (
                    <Card shadow="sm" padding="lg" radius="md" withBorder key={meal.id}>
                        {meal.imageUrl && (
                            <Card.Section>
                                <Image src={meal.imageUrl} height={160} alt={meal.title} />
                            </Card.Section>
                        )}
                        <Group justify="space-between" mt="md" mb="xs">
                            <Text fw={500}>{meal.title}</Text>
                            <Badge color="blue">{meal.calories} ккал</Badge>
                        </Group>
                        <Text size="sm" c="dimmed">Время: {meal.time}</Text>
                        <Text size="sm" mt="xs">Б: {meal.protein} | Ж: {meal.fat} | У: {meal.carbs}</Text>
                    </Card>
                ))}
            </SimpleGrid>
        </Container>
    );
}