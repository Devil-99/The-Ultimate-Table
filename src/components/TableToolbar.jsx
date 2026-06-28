import { Button, Flex, Text } from "@chakra-ui/react";
import { FiDownload } from "react-icons/fi";

const TableToolbar = ({
  title,
  enableExport,
  onExport,
}) => {
  return (
    <Flex justify="space-between" align="center" mb={4}>
      <Text fontSize="xl" fontWeight="semibold">
        {title}
      </Text>

      {enableExport && (
        <Button
          size="sm"
          leftIcon={<FiDownload />}
          onClick={onExport}
        >
          Download
        </Button>
      )}
    </Flex>
  );
};

export default TableToolbar;