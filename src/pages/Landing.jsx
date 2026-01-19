import { useTheme } from '../theme';
import { useGetAllUsers } from '@hooks/useGetAllUsers';
import AddUser from '@features/user/components/add-user';
import { Text } from '@components';

const Landing = () => {
  const { currentTheme, themeName, toggleTheme, availableThemes } = useTheme();
  const { users } = useGetAllUsers();
  return (
    <div className="min-h-screen bg-(--background) transition-colors duration-300">
      <div className="container mx-auto p-8">
        {/* Header with Theme Toggle */}
        <div className="flex justify-between items-center mb-8">
          <Text variant="h1" as="h1">
            {themeName} Theme
          </Text>
          <div className="flex gap-4 items-center">
            <Text variant="body_sm" className="text-(--muted-foreground)">
              Available: {availableThemes.join(', ')}
            </Text>
            <button
              onClick={toggleTheme}
              className="btn-primary flex items-center gap-2"
              aria-label="Toggle theme"
            >
              <Text as="span">Switch Theme</Text>
            </button>
          </div>
        </div>

        {/* Theme Info Card */}
        <div className="card mb-8">
          <Text variant="h3" as="h3" className="mb-2">
            Current Theme: {currentTheme}
          </Text>
          <Text variant="body_sm" className="text-(--muted-foreground)">
            Click Switch Theme to cycle through: {availableThemes.join(' → ')}
          </Text>
        </div>

        {/* Users List */}
        <div className="card mb-8">
          <Text variant="h2" as="h2" className="mb-4">
            Users List
          </Text>
          <ul className="space-y-2">
            {users?.map((user) => (
              <li key={user.id} className="list-item">
                <Text variant="body">{user.name}</Text>
              </li>
            ))}
          </ul>
        </div>

        {/* Add User Component */}
        <AddUser />
      </div>
    </div>
  );
};

export default Landing;
