import { Container, Title, Card, Avatar, Text, Group, Progress, SimpleGrid, Paper } from '@mantine/core';
import { IconUser, IconTarget, IconActivity } from '@tabler/icons-react';

export function ProfilePage() {
    // Моковые данные пользователя
    const user = {
        name: 'Полина Аниськина',
        email: 'polina@example.com',
        targetCalories: 2000,
        currentCalories: 1450,
        weight: 70,
        height: 170,
    };

    const progressPercent = (user.currentCalories / user.targetCalories) * 100;

    return (
        <Container size="md">
            <Title order={2} mb="lg">Мой профиль</Title>

            <Card shadow="sm" padding="xl" radius="md" withBorder>
                <Group>
                    <Avatar size={80} radius="xl" color="blue">
                        <IconUser size={50} />
                    </Avatar>
                    <div>
                        <Text fw={500} size="lg">{user.name}</Text>
                        <Text c="dimmed" size="sm">{user.email}</Text>
                    </div>
                </Group>

                <SimpleGrid cols={{ base: 1, sm: 2 }} mt="xl">
                    <Paper p="md" withBorder>
                        <Group mb="xs">
                            <IconTarget size="1.2rem" color="var(--mantine-color-blue-6)" />
                            <Text fw={500}>Дневная норма</Text>
                        </Group>
                        <Text size="xl" fw={700}>{user.targetCalories} ккал</Text>
                    </Paper>

                    <Paper p="md" withBorder>
                        <Group mb="xs">
                            <IconActivity size="1.2rem" color="var(--mantine-color-green-6)" />
                            <Text fw={500}>Вес / Рост</Text>
                        </Group>
                        <Text size="xl" fw={700}>{user.weight} кг / {user.height} см</Text>
                    </Paper>
                </SimpleGrid>

                <div style={{ marginTop: '2rem' }}>
                    <Group justify="space-between" mb="xs">
                        <Text fw={500}>Прогресс за сегодня</Text>
                        <Text size="sm" c="dimmed">{user.currentCalories} / {user.targetCalories} ккал</Text>
                    </Group>
                    <Progress value={progressPercent} color={progressPercent > 100 ? 'red' : 'blue'} size="lg" radius="xl" />
                </div>
            </Card>
        </Container>
    );
}