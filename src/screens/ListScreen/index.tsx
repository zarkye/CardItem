import React, { useState } from "react";
import { FlatList } from "react-native";
import { Container, Header, Title } from "./styles";

import { CardItem } from "../../components/CardItem";
import { ListEmpty } from "../../components/ListEmpty";

type Item = {
  id: string;
  title: string;
  description: string;
}

export function ListScreen() {
  const [items, setItems] = useState<Item[]>([
    { id: "1", title: "TESTE", description: "ITEM 1" },
    { id: "2", title: "TESTE", description: "ITEM 2" },
    { id: "3", title: "TESTE", description: "ITEM 3" },
  ]);

  return (
    <Container>
      <Header>
        <Title>Minhas Tarefas</Title>
      </Header>

      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <CardItem title={item.title} description={item.description} />
        )}
        ListEmptyComponent={<ListEmpty message="Nenhum item encontrado!" />}
        contentContainerStyle={items.length === 0 ? { flex: 1 } : {}}
        showsVerticalScrollIndicator={false}
      />
    </Container>
  );
}
