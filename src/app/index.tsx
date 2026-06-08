import * as AgeRange from "expo-age-range";
import { useState } from "react";
import { Button, StyleSheet, Text, View } from "react-native";

export default function TabOneScreen() {
  const [result, setResult] = useState<
    AgeRange.AgeRangeResponse | { error: string } | null
  >(null);

  const requestAgeRange = async () => {
    try {
      const ageRange = await AgeRange.requestAgeRangeAsync({
        threshold1: 10,
        threshold2: 13,
        threshold3: 18,
      });
      setResult(ageRange);
    } catch (error) {
      setResult({ error: (error as Error).message });
    }
  };

  return (
    <View style={styles.container}>
      <Button title="Request Age Range" onPress={requestAgeRange} />
      {result && (
        <Text style={styles.result}>
          {"error" in result
            ? `Error: ${result.error}`
            : `Lower age bound: ${result.lowerBound}`}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },
  result: {
    marginTop: 20,
    fontSize: 16,
  },
});
