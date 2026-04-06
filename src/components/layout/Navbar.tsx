import {
  Box,
  Flex,
  HStack,
  IconButton,
  Input,
  InputGroup,
  InputLeftElement,
  InputRightElement,
  Text,
  useColorMode,
  useColorModeValue,
  Button,
  Kbd,
} from "@chakra-ui/react";
import { useRef, useState, useEffect } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { BsSearch, BsX } from "react-icons/bs";
import { IoGameController } from "react-icons/io5";
import { MdOutlineWbSunny, MdNightlight } from "react-icons/md";
import { GiBookshelf } from "react-icons/gi";
import { motion, AnimatePresence } from "framer-motion";

const MotionBox = motion(Box);

const Navbar = () => {
  const { colorMode, toggleColorMode } = useColorMode();
  const isDark = colorMode === "dark";
  const navigate = useNavigate();

  const [query, setQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "/" && document.activeElement !== inputRef.current) {
        event.preventDefault();
        inputRef.current?.focus();
      }

      if (event.key === "Escape") {
        setQuery("");
        inputRef.current?.blur();
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const handleSearch = (event: FormEvent) => {
    event.preventDefault();
    if (query.trim()) {
      navigate(`/?search=${encodeURIComponent(query.trim())}`);
    }
  };

  const navBg = useColorModeValue(
    scrolled ? "rgba(253,243,248,0.96)" : "rgba(255,248,252,0.9)",
    scrolled ? "rgba(9,9,15,0.92)" : "rgba(9,9,15,0.75)"
  );

  return (
    <MotionBox
      as="nav"
      position="sticky"
      top={0}
      zIndex={100}
      bg={navBg}
      backdropFilter="blur(16px)"
      borderBottom="1px solid"
      borderColor={scrolled ? (isDark ? "brand.500" : "light.border") : "transparent"}
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      <Flex
        maxW="1600px"
        mx="auto"
        px={{ base: 4, md: 8 }}
        py={3}
        align="center"
        gap={{ base: 2, md: 4 }}
        wrap={{ base: "wrap", md: "nowrap" }}
      >
        <Link to="/">
          <HStack spacing={2} flexShrink={0} role="group">
            <Box
              as={IoGameController}
              fontSize="26px"
              color="brand.accent"
              transition="transform 0.3s ease"
              _groupHover={{ transform: "rotate(-15deg) scale(1.1)" }}
            />
            <Text
              fontFamily="heading"
              fontWeight="700"
              fontSize={{ base: "md", md: "xl" }}
              letterSpacing={{ base: "0.08em", md: "0.12em" }}
              bgGradient="linear(to-r, brand.accent, brand.accentHover)"
              bgClip="text"
              textTransform="uppercase"
            >
              GameHub
            </Text>
          </HStack>
        </Link>

        <Box
          as="form"
          onSubmit={handleSearch}
          flex={1}
          maxW={{ base: "100%", md: "560px" }}
          minW={{ base: "100%", md: "auto" }}
          order={{ base: 3, md: 0 }}
          mx={{ base: 0, md: "auto" }}
        >
          <InputGroup size="md">
            <InputLeftElement pointerEvents="none" pl={1}>
              <Box
                as={BsSearch}
                color={isFocused ? "brand.accent" : "text.muted"}
                fontSize="15px"
                transition="color 0.2s"
              />
            </InputLeftElement>

            <Input
              ref={inputRef}
              value={query}
              onChange={(event: ChangeEvent<HTMLInputElement>) =>
                setQuery(event.target.value)
              }
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              placeholder="Search games..."
              pl={9}
              pr={query ? 16 : 20}
              bg={isDark ? "brand.700" : "light.surface"}
              border="1px solid"
              borderColor={isFocused ? "brand.accent" : isDark ? "brand.500" : "light.border"}
              borderRadius="md"
              color={isDark ? "text.primary" : "light.text"}
              fontFamily="body"
              fontSize="sm"
              letterSpacing="0.03em"
              _placeholder={{ color: isDark ? "text.muted" : "light.textMuted", fontFamily: "body" }}
              _hover={{ borderColor: isDark ? "brand.accentDim" : "light.accent" }}
              _focus={{
                borderColor: isDark ? "brand.accent" : "light.accent",
                boxShadow: isDark
                  ? "0 0 0 1px #c9a84c, 0 0 16px rgba(201,168,76,0.15)"
                  : "0 0 0 1px #d86f96, 0 0 18px rgba(216,111,150,0.18)",
                bg: isDark ? "brand.700" : "light.surface",
              }}
              transition="all 0.2s ease"
            />

            <InputRightElement w="auto" pr={2}>
              <AnimatePresence mode="wait">
                {query ? (
                  <MotionBox
                    key="clear"
                    initial={{ opacity: 0, scale: 0.7 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.7 }}
                    transition={{ duration: 0.15 }}
                  >
                    <IconButton
                      aria-label="Clear search"
                      icon={<BsX />}
                      size="xs"
                      variant="ghost"
                      color="text.muted"
                      _hover={{ color: "brand.accent" }}
                      onClick={() => {
                        setQuery("");
                        inputRef.current?.focus();
                      }}
                    />
                  </MotionBox>
                ) : (
                  <MotionBox
                    key="hint"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    <Kbd
                      fontSize="10px"
                      bg={isDark ? "brand.600" : "light.surfaceAlt"}
                      color={isDark ? "text.muted" : "light.textMuted"}
                      border="none"
                      borderRadius="sm"
                      px={1.5}
                      py={0.5}
                    >
                      /
                    </Kbd>
                  </MotionBox>
                )}
              </AnimatePresence>
            </InputRightElement>
          </InputGroup>
        </Box>

        <HStack spacing={2} flexShrink={0}>
          <Button
            as={Link}
            to="/library"
            leftIcon={<GiBookshelf />}
            variant="ghost"
            size="sm"
            fontFamily="heading"
            fontSize="xs"
            letterSpacing="0.08em"
            color="text.secondary"
            _hover={{
              color: isDark ? "brand.accent" : "light.accent",
              bg: isDark ? "brand.600" : "light.surfaceAlt",
            }}
            display={{ base: "none", md: "flex" }}
          >
            My Library
          </Button>

          <IconButton
            as={Link}
            to="/library"
            aria-label="My Library"
            icon={<GiBookshelf />}
            variant="ghost"
            size="sm"
            color="text.secondary"
            _hover={{ color: "brand.accent" }}
            display={{ base: "flex", md: "none" }}
          />

          <IconButton
            aria-label="Toggle color mode"
            icon={
              isDark ? (
                <MdOutlineWbSunny fontSize="17px" />
              ) : (
                <MdNightlight fontSize="17px" />
              )
            }
            onClick={toggleColorMode}
            variant="ghost"
            size="sm"
            color={isDark ? "brand.accent" : "light.accent"}
            _hover={{
              color: isDark ? "brand.accentHover" : "light.accentHover",
              bg: isDark ? "brand.600" : "light.surfaceAlt",
              transform: "rotate(20deg)",
            }}
            transition="all 0.25s ease"
          />
        </HStack>
      </Flex>
    </MotionBox>
  );
};

export default Navbar;
