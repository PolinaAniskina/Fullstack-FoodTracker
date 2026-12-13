import { useForm } from '@mantine/form';
import { TextInput, NumberInput, Button, Stack, Container, Title, Notification } from '@mantine/core';
import { useNavigate } from 'react-router-dom';
import { apiClient } from '../shared/api/client';
import { Transition } from '@mantine/core';
import { useState, useEffect } from 'react';

export function AddMealPage() {
    const navigate = useNavigate();
    const [isSubmitting, setIsSubmitting] = useState(false);

    const [mounted, setMounted] = useState(false);
    useEffect(() => { setMounted(true); }, []);

    const form = useForm({
        initialValues: {
            title: '',
            calories: 0,
            protein: 0,
            fat: 0,
            carbs: 0,
        },
        // Правила валидации
        validate: {
            title: (value) => (value.trim().length < 2 ? 'Название должно быть длиннее 2 символов' : null),
            calories: (value) => (value <= 0 ? 'Калорийность должна быть больше 0' : null),
        },
    });

    const handleSubmit = async (values: typeof form.values) => {
        setIsSubmitting(true);
        try {
            // Отправляем POST запрос. user_id=1 временно
            await apiClient.post('/meals/?user_id=1', values);
            alert('Прием пищи успешно добавлен!');
            navigate('/'); // Возвращаемся на главную
        } catch (error) {
            alert('Ошибка при сохранении');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <Container size="sm">
            <Transition mounted={mounted} transition="fade" duration={400} timingFunction="ease">
                {(styles) => (
                    <div style={styles}>
                        <Title order={2} mb="md">Добавить прием пищи</Title>
                        <form onSubmit={form.onSubmit(handleSubmit)}>
                            <Stack>
                                <TextInput
                                    label="Название блюда"
                                    placeholder="Например, Салат Цезарь"
                                    withAsterisk
                                    {...form.getInputProps('title')} // Автоматически привязывает value, onChange и error
                                />
                                <NumberInput
                                    label="Калорийность (ккал)"
                                    withAsterisk
                                    {...form.getInputProps('calories')}
                                />
                                <NumberInput label="Белки (г)" {...form.getInputProps('protein')} />
                                <NumberInput label="Жиры (г)" {...form.getInputProps('fat')} />
                                <NumberInput label="Углеводы (г)" {...form.getInputProps('carbs')} />

                                <Button type="submit" mt="md" loading={isSubmitting}>
                                    Сохранить
                                </Button>
                            </Stack>
                        </form>
                    </div>
                )}
            </Transition>
        </Container>
    );
}