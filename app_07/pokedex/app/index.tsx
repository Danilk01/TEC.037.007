import { use, useEffect } from 'react';
import { View } from 'react-native';
import { ScrollView } from 'react-native-reanimated/lib/typescript/Animated';

export default function App() {
    const [pokemons, setPokemons] = useState([]);
    useEffect(() => {
        buscarPokemons();
    }, []);

    async function buscarPokemons() {
        const resposta = await fetch('https://pokeapi.co/api/v2/pokemon?limit=151');
        const data = await resposta.json();
        console.log(resposta);
        setPokemons(data);

    }
  return (
    <ScrollView>
        {pokemons.map((pokemon) => (
            <View>
                <Text>{pokemon.name}</Text>
            </View>
        ))}
    </ScrollView>
  );
}