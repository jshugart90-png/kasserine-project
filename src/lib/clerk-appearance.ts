export const clerkAppearance = {
  variables: {
    colorPrimary: "#c08a3e",
    colorDanger: "#c08a3e",
    colorSuccess: "#869076",
    colorWarning: "#d49f53",
    colorNeutral: "#f2eee4",
    colorBackground: "#14181c",
    colorInputBackground: "#1e262d",
    colorInputText: "#f2eee4",
    colorText: "#f2eee4",
    colorTextSecondary: "rgba(242, 238, 228, 0.72)",
    borderRadius: "2px",
    fontFamily: "var(--font-ibm-plex-sans), system-ui, sans-serif",
    fontFamilyButtons: "var(--font-ibm-plex-mono), monospace",
  },
  elements: {
    rootBox: "w-full",
    card: {
      backgroundColor: "#1e262d",
      borderColor: "rgba(242, 238, 228, 0.12)",
      boxShadow: "none",
    },
    headerTitle: {
      fontFamily: "var(--font-newsreader), Georgia, serif",
      fontWeight: "500",
    },
    headerSubtitle: {
      color: "rgba(242, 238, 228, 0.72)",
    },
    formButtonPrimary: {
      backgroundColor: "#c08a3e",
      color: "#14181c",
      fontFamily: "var(--font-ibm-plex-mono), monospace",
      fontSize: "13px",
      letterSpacing: "0.08em",
      textTransform: "none",
      "&:hover": {
        backgroundColor: "#d49f53",
      },
    },
    formFieldInput: {
      borderColor: "rgba(242, 238, 228, 0.12)",
    },
    footerActionLink: {
      color: "#c08a3e",
    },
    identityPreviewEditButton: {
      color: "#c08a3e",
    },
    socialButtonsBlockButton: {
      borderColor: "rgba(242, 238, 228, 0.12)",
    },
    dividerLine: {
      backgroundColor: "rgba(242, 238, 228, 0.12)",
    },
    organizationSwitcherTrigger: {
      borderColor: "rgba(242, 238, 228, 0.12)",
      backgroundColor: "#1e262d",
      color: "#f2eee4",
    },
    userButtonPopoverCard: {
      backgroundColor: "#1e262d",
      borderColor: "rgba(242, 238, 228, 0.12)",
    },
  },
};
