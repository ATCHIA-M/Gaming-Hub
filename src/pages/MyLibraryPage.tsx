import {
  Box,
  Button,
  HStack,
  SimpleGrid,
  Text,
  VStack,
  useColorModeValue,
} from "@chakra-ui/react";
import { Link } from "react-router-dom";
import { IoBookmark, IoGrid } from "react-icons/io5";
import GameCard from "../components/game/GameCard";
import { useLibrary } from "../context/LibraryContext";
import { mockGames } from "../mocks/mockGames";

const MyLibraryPage = () => {
  const { libraryIds } = useLibrary();
  const savedGames = mockGames.filter((game) => libraryIds.includes(game.id));
  const mutedColor = useColorModeValue("light.textMuted", "text.muted");
  const titleColor = useColorModeValue("light.text", "text.primary");
  const panelBg = useColorModeValue("light.surface", "brand.800");
  const borderColor = useColorModeValue("light.border", "brand.500");
  const iconColor = useColorModeValue("light.accent", "brand.accent");

  return (
    <VStack align="stretch" spacing={6}>
      <HStack justify="space-between" align="flex-start" flexWrap="wrap" gap={3}>
        <Box>
          <Text
            fontFamily="heading"
            fontSize={{ base: "xl", md: "2xl" }}
            fontWeight="700"
            letterSpacing="0.08em"
            textTransform="uppercase"
            color={titleColor}
          >
            My Library
          </Text>
          <Text fontSize="sm" color={mutedColor} fontFamily="body" mt={1}>
            {savedGames.length} saved {savedGames.length === 1 ? "game" : "games"}
          </Text>
        </Box>

        <Button
          as={Link}
          to="/"
          leftIcon={<IoGrid />}
          variant="ghost"
          size="sm"
          w={{ base: "100%", sm: "auto" }}
          color="text.secondary"
          _hover={{ color: "brand.accent" }}
        >
          Browse Games
        </Button>
      </HStack>

      {savedGames.length > 0 ? (
        <SimpleGrid columns={{ base: 1, sm: 2, lg: 3, xl: 4 }} spacing={5}>
          {savedGames.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </SimpleGrid>
      ) : (
        <VStack
          spacing={4}
          py={{ base: 14, md: 20 }}
          px={6}
          borderRadius="2xl"
          bg={panelBg}
          border="1px solid"
          borderColor={borderColor}
          textAlign="center"
        >
          <Box
            as={IoBookmark}
            fontSize="42px"
            color={iconColor}
            opacity={0.85}
          />
          <Text fontFamily="heading" fontSize="lg" letterSpacing="0.08em" color={titleColor}>
            Your library is empty
          </Text>
          <Text maxW="420px" fontSize="sm" color={mutedColor} fontFamily="body">
            Save games from the home page and they will show up here automatically.
          </Text>
          <Button as={Link} to="/" variant="accent" size="sm" w={{ base: "100%", sm: "auto" }}>
            Start Building Your Library
          </Button>
        </VStack>
      )}
    </VStack>
  );
};

export default MyLibraryPage;
