import { AppShell, NavLink, Title, Container } from '@mantine/core';
import { IconNotebook, IconPlus, IconChartBar, IconUser } from '@tabler/icons-react';
import { Link, Outlet, useLocation } from 'react-router-dom';

export function Layout() {
    const location = useLocation();

    return (
        <AppShell
            header={{ height: 60 }}
            navbar={{ width: 250, breakpoint: 'sm' }}
            padding="md"
        >
            <AppShell.Header>
                <Container h="100%" style={{ display: 'flex', alignItems: 'center' }}>
                    <Title order={3}>Food Tracker</Title>
                </Container>
            </AppShell.Header>

            <AppShell.Navbar p="md">
                <NavLink component={Link} to="/" label="Дневник" leftSection={<IconNotebook size="1rem" />} active={location.pathname === '/'} />
                <NavLink component={Link} to="/add" label="Добавить еду" leftSection={<IconPlus size="1rem" />} active={location.pathname === '/add'} />
                <NavLink component={Link} to="/stats" label="Статистика" leftSection={<IconChartBar size="1rem" />} active={location.pathname === '/stats'} />
                <NavLink component={Link} to="/profile" label="Профиль" leftSection={<IconUser size="1rem" />} active={location.pathname === '/profile'} />
            </AppShell.Navbar>

            <AppShell.Main>
                <Outlet /> {/* Сюда будут рендериться страницы */}
            </AppShell.Main>
        </AppShell>
    );
}