import {
  extendTheme,
  type ThemeConfig,
  type StyleFunctionProps,
} from "@chakra-ui/react";

const config: ThemeConfig = {
  initialColorMode: "dark",
  useSystemColorMode: false,
};

const colors = {
  brand: {
    900: "#09090f",   // deepest navy — main bg
    800: "#0f1020",   // slightly lighter — card bg
    700: "#161830",   // sidebar / surface
    600: "#1e2040",   // hover states
    500: "#2a2d5a",   // borders / dividers
    accent: "#c9a84c",      // amber-bronze
    accentHover: "#e0c068", // lighter amber on hover
    accentDim: "#8a6f2e",   // muted accent
  },
  light: {
    bg: "#fdf3f8",
    surface: "#fff8fc",
    surfaceAlt: "#f7e7ef",
    border: "#dfbfd0",
    hover: "#efd5e1",
    text: "#402734",
    textMuted: "#7d5b6c",
    accent: "#d86f96",
    accentHover: "#c95f87",
    accentSoft: "#f4d4e2",
  },
  text: {
    primary: "#f0eee8",
    secondary: "#a8a8b8",
    muted: "#5a5a72",
  },
};

const fonts = {
  heading: `'Orbitron', sans-serif`,
  body: `'Rajdhani', sans-serif`,
  mono: `'Rajdhani', monospace`,
};

const styles = {
  global: (props: StyleFunctionProps) => ({
    body: {
      bg: props.colorMode === "dark" ? "brand.900" : "light.bg",
      color: props.colorMode === "dark" ? "text.primary" : "light.text",
      fontFamily: "body",
    },
    "::-webkit-scrollbar": {
      width: "6px",
    },
    "::-webkit-scrollbar-track": {
      bg: props.colorMode === "dark" ? "brand.900" : "light.surfaceAlt",
    },
    "::-webkit-scrollbar-thumb": {
      bg: props.colorMode === "dark" ? "brand.500" : "light.border",
      borderRadius: "full",
    },
    "::-webkit-scrollbar-thumb:hover": {
      bg: props.colorMode === "dark" ? "brand.accent" : "light.accent",
    },
  }),
};

const components = {
  Button: {
    baseStyle: {
      fontFamily: "heading",
      letterSpacing: "0.05em",
      borderRadius: "sm",
    },
    variants: {
      accent: (props: StyleFunctionProps) => ({
        bg: props.colorMode === "dark" ? "brand.accent" : "light.accent",
        color: props.colorMode === "dark" ? "brand.900" : "white",
        _hover: {
          bg: props.colorMode === "dark" ? "brand.accentHover" : "light.accentHover",
          transform: "translateY(-1px)",
          boxShadow:
            props.colorMode === "dark"
              ? "0 4px 20px rgba(201, 168, 76, 0.35)"
              : "0 8px 24px rgba(216, 111, 150, 0.24)",
        },
        _active: { transform: "translateY(0)" },
        transition: "all 0.2s ease",
      }),
      ghost: (props: StyleFunctionProps) => ({
        color: props.colorMode === "dark" ? "text.secondary" : "light.textMuted",
        _hover: {
          bg: props.colorMode === "dark" ? "brand.600" : "light.surfaceAlt",
          color: props.colorMode === "dark" ? "brand.accent" : "light.accent",
        },
      }),
    },
  },
  Card: {
    baseStyle: {
      container: {
        bg: "brand.800",
        borderRadius: "lg",
        borderWidth: "1px",
        borderColor: "brand.500",
        overflow: "hidden",
        transition: "all 0.25s ease",
        _hover: {
          borderColor: "brand.accent",
          transform: "translateY(-4px)",
          boxShadow: "0 8px 32px rgba(201, 168, 76, 0.15)",
        },
      },
    },
  },
  Badge: {
    variants: {
      accent: {
        bg: "brand.accentDim",
        color: "brand.accent",
        borderRadius: "sm",
        fontFamily: "heading",
        fontSize: "2xs",
        letterSpacing: "0.08em",
      },
    },
  },
  Heading: {
    baseStyle: (props: StyleFunctionProps) => ({
      fontFamily: "heading",
      letterSpacing: "0.04em",
      color: props.colorMode === "dark" ? "text.primary" : "light.text",
    }),
  },
  Input: {
    variants: {
      filled: (props: StyleFunctionProps) => ({
        field: {
          bg: props.colorMode === "dark" ? "brand.700" : "light.surface",
          border: "1px solid",
          borderColor: props.colorMode === "dark" ? "brand.500" : "light.border",
          color: props.colorMode === "dark" ? "text.primary" : "light.text",
          _hover: {
            borderColor: props.colorMode === "dark" ? "brand.accent" : "light.accent",
            bg: props.colorMode === "dark" ? "brand.600" : "light.surfaceAlt",
          },
          _focus: {
            borderColor: props.colorMode === "dark" ? "brand.accent" : "light.accent",
            boxShadow:
              props.colorMode === "dark"
                ? "0 0 0 1px #c9a84c"
                : "0 0 0 1px #d86f96",
            bg: props.colorMode === "dark" ? "brand.700" : "light.surface",
          },
          _placeholder: {
            color: props.colorMode === "dark" ? "text.muted" : "light.textMuted",
          },
        },
      }),
    },
    defaultProps: { variant: "filled" },
  },
  Select: {
    variants: {
      filled: (props: StyleFunctionProps) => ({
        field: {
          bg: props.colorMode === "dark" ? "brand.700" : "light.surface",
          borderColor: props.colorMode === "dark" ? "brand.500" : "light.border",
          color: props.colorMode === "dark" ? "text.primary" : "light.text",
          _hover: {
            borderColor: props.colorMode === "dark" ? "brand.accent" : "light.accent",
          },
          _focus: {
            borderColor: props.colorMode === "dark" ? "brand.accent" : "light.accent",
          },
        },
      }),
    },
    defaultProps: { variant: "filled" },
  },
};

const theme = extendTheme({
  config,
  colors,
  fonts,
  styles,
  components,
  radii: {
    sm: "4px",
    md: "8px",
    lg: "12px",
    xl: "16px",
  },
  shadows: {
    accent: "0 0 20px rgba(201, 168, 76, 0.25)",
    card: "0 4px 24px rgba(0, 0, 0, 0.5)",
  },
});

export default theme;
