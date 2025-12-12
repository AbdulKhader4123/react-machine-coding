import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import type { GenderFilter } from '../models/user';

interface GenderToggleButtonProps {
  gender: GenderFilter;
  setGender: (gender: GenderFilter) => void;
}

export default function GenderToggleButton({ gender, setGender }: GenderToggleButtonProps) {

  return (
    <ToggleButtonGroup
      color="primary"
      value={gender}
      exclusive
      onChange={(_, gender) => setGender(gender)}
      aria-label="Platform"
    >
      <ToggleButton value="male">Male</ToggleButton>
      <ToggleButton value="female">Female</ToggleButton>
      <ToggleButton value="all">All</ToggleButton>
    </ToggleButtonGroup>
  );
}
