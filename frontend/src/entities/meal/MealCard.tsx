import { Card, Image, Text, Badge, Group, Button } from '@mantine/core';
import { IconTrash } from '@tabler/icons-react';
import type { Meal } from './model';

interface MealCardProps {
    meal: Meal;
    onDelete: (id: number) => void;
}

export function MealCard({ meal, onDelete }: MealCardProps) {
    return (
        <Card shadow="sm" padding="lg" radius="md" withBorder>
            {meal.image_url && (
                <Card.Section>
                    <Image src={meal.image_url} height={160} alt={meal.title} />
                </Card.Section>
            )}
            <Group justify="space-between" mt="md" mb="xs">
                <Text fw={500}>{meal.title}</Text>
                <Badge color="blue">{meal.calories} ккал</Badge>
            </Group>
            <Text size="sm" c="dimmed">Б: {meal.protein} | Ж: {meal.fat} | У: {meal.carbs}</Text>

            <Button
                variant="light"
                color="red"
                fullWidth
                mt="md"
                leftSection={<IconTrash size="1rem" />}
                onClick={() => meal.id && onDelete(meal.id)}
            >
                Удалить
            </Button>
        </Card>
    );
}