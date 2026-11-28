import { Container, Title, TextInput, NumberInput, Button, Stack } from '@mantine/core';
import { useState } from 'react';

export function AddMealPage() {
    const [title, setTitle] = useState('');
    const [calories, setCalories] = useState<number | string>('');

    const handleSave = () => {
        console.log('Сохранение:', { title, calories });
        alert('Данные отправлены в консоль! (Пока что)');
    };

    return (
        <Container size="sm">
            <Title order={2} mb="md">Добавить прием пищи</Title>
            <Stack>
                <TextInput label="Название блюда" placeholder="Например, Салат Цезарь" value={title} onChange={(e) => setTitle(e.currentTarget.value)} />
                <NumberInput label="Калорийность (ккал)" placeholder="Введите число" value={calories} onChange={setCalories} />
                {/* Здесь позже будет загрузка фото */}
                <Button onClick={handleSave} mt="md">Сохранить</Button>
            </Stack>
        </Container>
    );
}