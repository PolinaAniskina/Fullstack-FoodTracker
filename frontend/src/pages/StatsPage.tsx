import { Container, Title, SimpleGrid, Card, Text } from '@mantine/core';
import { BarChart, LineChart } from '@mantine/charts';

export function StatsPage() {
    // Моковые данные для графика за неделю
    const weeklyData = [
        { day: 'Пн', calories: 1800, protein: 80, fat: 60, carbs: 200 },
        { day: 'Вт', calories: 2100, protein: 90, fat: 70, carbs: 220 },
        { day: 'Ср', calories: 1950, protein: 85, fat: 65, carbs: 210 },
        { day: 'Чт', calories: 1700, protein: 75, fat: 50, carbs: 180 },
        { day: 'Пт', calories: 2300, protein: 100, fat: 80, carbs: 250 },
        { day: 'Сб', calories: 2500, protein: 110, fat: 90, carbs: 280 },
        { day: 'Вс', calories: 1450, protein: 60, fat: 40, carbs: 150 },
    ];

    // Моковые данные для графика по времени (сегодня)
    const dailyData = [
        { time: '08:00', calories: 350 },
        { time: '10:00', calories: 150 },
        { time: '13:00', calories: 550 },
        { time: '16:00', calories: 200 },
        { time: '19:00', calories: 600 },
    ];

    return (
        <Container size="lg">
            <Title order={2} mb="lg">Статистика</Title>

            <SimpleGrid cols={{ base: 1, md: 2 }}>
                {/* График калорий за неделю */}
                <Card shadow="sm" padding="lg" radius="md" withBorder>
                    <Text fw={500} mb="md">Калории за последние 7 дней</Text>
                    <BarChart
                        h={300}
                        data={weeklyData}
                        dataKey="day"
                        series={[{ name: 'calories', color: 'blue.6' }]}
                        tickLine="y"
                    />
                </Card>

                {/* График набора калорий за сегодня */}
                <Card shadow="sm" padding="lg" radius="md" withBorder>
                    <Text fw={500} mb="md">Приемы пищи за сегодня (ккал)</Text>
                    <LineChart
                        h={300}
                        data={dailyData}
                        dataKey="time"
                        series={[{ name: 'calories', color: 'teal.6' }]}
                        curveType="natural"
                    />
                </Card>
            </SimpleGrid>
        </Container>
    );
}