import { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

interface SearchBarProps {
  onSearch: (cityName: string) => void;
  loading?: boolean;
}

export default function SearchBar({
  onSearch,
  loading = false,
}: SearchBarProps) {
  const [searchText, setSearchText] = useState("");

  const handleSearch = () => {
    if (searchText.trim()) onSearch(searchText.trim());
  };

  return (
    <View style={styles.container}>
      <View style={styles.inputRow}>
        <TextInput
          value={searchText}
          onChangeText={setSearchText}
          placeholder="Digite o nome da cidade..."
          placeholderTextColor="rgba(255,255,255,0.5)"
          autoCapitalize="words"
          autoCorrect={false}
          editable={!loading}
          returnKeyType="search"
          onSubmitEditing={handleSearch}
          style={styles.input}
        />
        <TouchableOpacity
          onPress={handleSearch}
          disabled={loading || !searchText.trim()}
          style={[
            styles.button,
            (!searchText.trim() || loading) && styles.buttonDisabled,
          ]}
          activeOpacity={0.85}
        >
          <Text style={styles.buttonText}>{loading ? "..." : "Buscar"}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    marginBottom: 12,
  },

  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.15)",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.25)",
    paddingLeft: 18,
    paddingRight: 6,
    paddingVertical: 6,
    gap: 10,
  },

  input: {
    flex: 1,
    fontSize: 16,
    color: "#FFFFFF",
    paddingVertical: 10,
  },

  button: {
    backgroundColor: "rgba(255,255,255,0.92)",
    borderRadius: 13,
    paddingHorizontal: 20,
    paddingVertical: 11,
  },

  buttonDisabled: {
    backgroundColor: "rgba(255,255,255,0.38)",
  },

  buttonText: {
    fontSize: 15,
    fontWeight: "700",
    color: "#1A3A6B",
  },
});
