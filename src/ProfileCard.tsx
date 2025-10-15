interface ProfileCardProps {
  name: string;
  role: string;
  avatar?: string; // URL to profile image (optional)
  isActive?: boolean; // Whether the user is active (optional, default: false)
}
export const ProfileCard = ({ name, role, avatar, isActive = false }: ProfileCardProps) => {
  return (
    <div className={`p-4 border rounded-lg shadow-md ${isActive ? 'bg-green-50' : 'bg-white'}`}>
      {avatar && <img src={avatar} alt={`${name}'s avatar`} className="w-16 h-16 rounded-full mb-4" />}
      <h2 className="text-xl font-bold">{name}</h2>
      <p className="text-gray-600">{role}</p>
      {isActive && <span className="text-sm text-green-600 font-semibold">Active</span>}
    </div>
  );
}