import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface UserSelectorProps {
  value: string;
  onChange: (value: string) => void;
}

const SAMPLE_USERS = [
  { id: "user1", name: "John Smith" },
  { id: "user2", name: "Emma Wilson" },
  { id: "user3", name: "Michael Chen" },
  { id: "user4", name: "Sarah Johnson" },
];

export const UserSelector = ({ value, onChange }: UserSelectorProps) => {
  return (
    <div className="flex items-center gap-3">
      <label htmlFor="user-select" className="text-sm font-medium text-foreground whitespace-nowrap">
        Select User:
      </label>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger id="user-select" className="w-[200px]">
          <SelectValue placeholder="Choose a user" />
        </SelectTrigger>
        <SelectContent>
          {SAMPLE_USERS.map((user) => (
            <SelectItem key={user.id} value={user.id}>
              {user.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};