import { Box } from 'components/ui/box';
import {
  Select,
  SelectBackdrop,
  SelectContent,
  SelectDragIndicator,
  SelectDragIndicatorWrapper,
  SelectInput,
  SelectItem,
  SelectPortal,
  SelectTrigger,
} from 'components/ui/select';
import { Text } from 'components/ui/text';

export const Tab1 = () => {
  return (
    <Box className="p-4">
      <Text>Tab 1 Content</Text>
      <Select>
        <SelectTrigger>
          <SelectInput placeholder="Select option" className="flex-1" />
          {/* <SelectIcon className="mr-3" as={ChevronDownIcon} /> */}
        </SelectTrigger>
        <SelectPortal>
          <SelectBackdrop />
          <SelectContent>
            <SelectDragIndicatorWrapper>
              <SelectDragIndicator />
            </SelectDragIndicatorWrapper>
            <SelectItem label="Red" value="red" />
            <SelectItem label="Blue" value="blue" />
            <SelectItem label="Black" value="black" />
            <SelectItem label="Pink" value="pink" isDisabled={true} />
            <SelectItem label="Green" value="green" />
          </SelectContent>
        </SelectPortal>
      </Select>
    </Box>
  );
};
