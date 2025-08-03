import { View, StyleSheet, Pressable } from "react-native";
import ItemView, { ItemData } from "./ItemView"; // Asegúrate de exportar ItemData desde ItemView

interface ItemCollectionProps {
  data: ItemData[];
  viewType: "one" | "two" | "three";
  limit?: number;
}

const ItemCollection: React.FC<ItemCollectionProps> = ({
  data,
  viewType,
  limit,
}) => {
  const itemsToRender = limit ? data.slice(0, limit) : data;

  const getContainerStyle = () => {
    switch (viewType) {
      case "one":
        return styles.containerOne;
      case "two":
        return styles.containerTwo;
      case "three":
        return styles.containerThree;
      default:
        return styles.container;
    }
  };

  return (
    <Pressable>
      <View style={[styles.container, getContainerStyle()]}>
        {itemsToRender.map((item) => (
          <ItemView key={item.id} data={item} viewType={viewType} />
        ))}
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  containerOne: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 25,
    paddingHorizontal: 35,
  },
  containerTwo: {
    rowGap: 15,
    flexDirection: "row",
    justifyContent: "space-around",
    flexWrap: "wrap",
  },
  containerThree: {
    rowGap: 15,
    flexDirection: "column",
  },
});

export default ItemCollection;
