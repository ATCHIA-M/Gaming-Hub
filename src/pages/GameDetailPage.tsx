import {
  Badge,
  Box,
  Button,
  HStack,
  Image,
  SimpleGrid,
  Text,
  VStack,
  useColorModeValue,
} from "@chakra-ui/react";
import { Link, Navigate, useParams } from "react-router-dom";
import {
  IoArrowBack,
  IoBookmark,
  IoBookmarkOutline,
  IoCalendarOutline,
  IoStar,
  IoTimeOutline,
} from "react-icons/io5";
import { useLibrary } from "../context/LibraryContext";
import { mockGames } from "../mocks/mockGames";
import { getGameFallback } from "../utils/gameFallbacks";
import { getPlatformIcon, getRatingColor } from "../utils/platformIcons";

const GameDetailPage = () => {
  const { id } = useParams();
  const { isInLibrary, toggleLibrary } = useLibrary();

  const game = mockGames.find((item) => item.id === Number(id));

  const panelBg = useColorModeValue("light.surface", "brand.800");
  const cardBg = useColorModeValue("light.surfaceAlt", "rgba(255,255,255,0.02)");
  const borderColor = useColorModeValue("light.border", "brand.500");
  const mutedColor = useColorModeValue("light.textMuted", "text.muted");
  const titleColor = useColorModeValue("light.text", "text.primary");
  const accentColor = useColorModeValue("light.accent", "brand.accent");
  const chipBg = useColorModeValue("light.accentSoft", "brand.700");

  if (!game) {
    return <Navigate to="/" replace />;
  }

  const fallbackImage = getGameFallback(game);
  const saved = isInLibrary(game.id);

  return (
    <VStack align="stretch" spacing={6}>
      <Button
        as={Link}
        to="/"
        alignSelf="flex-start"
        leftIcon={<IoArrowBack />}
        variant="ghost"
        size="sm"
        color="text.secondary"
        _hover={{ color: "brand.accent" }}
      >
        Back to Browse
      </Button>

      <SimpleGrid columns={{ base: 1, lg: 2 }} spacing={6}>
        <Box
          overflow="hidden"
          borderRadius="2xl"
          border="1px solid"
          borderColor={borderColor}
          bg={panelBg}
          minH={{ base: "260px", md: "360px" }}
        >
          <Image
            src={game.background_image ?? fallbackImage}
            alt={game.name}
            w="100%"
            h="100%"
            objectFit="cover"
            onError={(event) => {
              event.currentTarget.src = fallbackImage;
            }}
          />
        </Box>

        <VStack
          align="stretch"
          spacing={5}
          borderRadius="2xl"
          border="1px solid"
          borderColor={borderColor}
          bg={panelBg}
          p={{ base: 5, md: 7 }}
        >
          <VStack align="stretch" spacing={3}>
            <HStack spacing={2} flexWrap="wrap">
              {game.genres.map((genre) => (
                <Badge
                  key={genre.id}
                  variant="subtle"
                  bg={chipBg}
                  color={accentColor}
                  borderRadius="full"
                  px={3}
                  py={1}
                >
                  {genre.name}
                </Badge>
              ))}
            </HStack>

            <Text
              fontFamily="heading"
              fontSize={{ base: "2xl", md: "3xl" }}
              fontWeight="700"
              letterSpacing="0.06em"
              textTransform="uppercase"
              color={titleColor}
            >
              {game.name}
            </Text>

            <Text color={mutedColor} fontFamily="body" fontSize="sm">
              Build your collection with quick save access from both the card view
              and this detail page.
            </Text>
          </VStack>

          <HStack spacing={3} flexWrap="wrap">
            <Button
              leftIcon={saved ? <IoBookmark /> : <IoBookmarkOutline />}
              variant={saved ? "accent" : "ghost"}
              onClick={() => toggleLibrary(game.id)}
              w={{ base: "100%", sm: "auto" }}
            >
              {saved ? "Saved in Library" : "Save to Library"}
            </Button>

            <Button
              as={Link}
              to="/library"
              variant="ghost"
              w={{ base: "100%", sm: "auto" }}
              color="text.secondary"
              _hover={{ color: "brand.accent" }}
            >
              Open Library
            </Button>
          </HStack>

          <SimpleGrid columns={{ base: 1, sm: 2 }} spacing={3}>
            <HStack
              border="1px solid"
              borderColor={borderColor}
              borderRadius="xl"
              px={4}
              py={3}
              bg={cardBg}
            >
              <Box as={IoStar} color={getRatingColor(game.rating)} fontSize="18px" />
              <Box>
                <Text fontSize="xs" color={mutedColor} textTransform="uppercase">
                  Rating
                </Text>
                <Text fontFamily="heading">{game.rating.toFixed(1)}</Text>
              </Box>
            </HStack>

            <HStack
              border="1px solid"
              borderColor={borderColor}
              borderRadius="xl"
              px={4}
              py={3}
              bg={cardBg}
            >
              <Box as={IoTimeOutline} color={accentColor} fontSize="18px" />
              <Box>
                <Text fontSize="xs" color={mutedColor} textTransform="uppercase">
                  Playtime
                </Text>
                <Text fontFamily="heading">{game.playtime}h</Text>
              </Box>
            </HStack>

            <HStack
              border="1px solid"
              borderColor={borderColor}
              borderRadius="xl"
              px={4}
              py={3}
              bg={cardBg}
            >
              <Box as={IoCalendarOutline} color={accentColor} fontSize="18px" />
              <Box>
                <Text fontSize="xs" color={mutedColor} textTransform="uppercase">
                  Release
                </Text>
                <Text fontFamily="heading">{game.released ?? "TBA"}</Text>
              </Box>
            </HStack>

            <HStack
              border="1px solid"
              borderColor={borderColor}
              borderRadius="xl"
              px={4}
              py={3}
              bg={cardBg}
            >
              <Text fontSize="lg" color={accentColor}>
                {game.metacritic ?? "--"}
              </Text>
              <Box>
                <Text fontSize="xs" color={mutedColor} textTransform="uppercase">
                  Metacritic
                </Text>
                <Text fontFamily="heading">Critic Score</Text>
              </Box>
            </HStack>
          </SimpleGrid>

          <Box>
            <Text
              fontFamily="heading"
              fontSize="sm"
              letterSpacing="0.08em"
              textTransform="uppercase"
              mb={3}
              color={titleColor}
            >
              Platforms
            </Text>
            <HStack spacing={3} flexWrap="wrap">
              {game.parent_platforms.map(({ platform }) => (
                <HStack
                  key={platform.id}
                  spacing={2}
                  px={3}
                  py={2}
                  borderRadius="full"
                  bg={chipBg}
                  color={mutedColor}
                  maxW="100%"
                >
                  <Box color={accentColor}>{getPlatformIcon(platform.slug)}</Box>
                  <Text fontSize="sm" noOfLines={1}>
                    {platform.name}
                  </Text>
                </HStack>
              ))}
            </HStack>
          </Box>
        </VStack>
      </SimpleGrid>
    </VStack>
  );
};

export default GameDetailPage;
