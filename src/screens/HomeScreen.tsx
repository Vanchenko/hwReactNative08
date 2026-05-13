import React, { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { StackScreenProps } from '@react-navigation/stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import { fetchHomeRecipes, getApiErrorMessage, type Recipe } from '../api';
import { ROUTES } from '../constants/routes';
import { ErrorMessage } from '../components';
import { RecipeCard } from '../components/RecipeCard';
import { MainTabParamList, RootStackParamList } from '../navigation/types';

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, typeof ROUTES.HOME>,
  StackScreenProps<RootStackParamList>
>;

const HomeScreen = ({ navigation }: Props) => {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [loadMoreErrorMessage, setLoadMoreErrorMessage] = useState('');

  const loadRecipes = useCallback(async () => {
    setIsLoading(true);
    setErrorMessage('');
    setLoadMoreErrorMessage('');

    try {
      const nextRecipes = await fetchHomeRecipes();
      setRecipes(nextRecipes);
    } catch (error) {
      setErrorMessage(getApiErrorMessage(error));
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadRecipes();
  }, [loadRecipes]);

  const handleLoadMore = useCallback(async () => {
    setIsLoadingMore(true);
    setLoadMoreErrorMessage('');

    try {
      const nextRecipes = await fetchHomeRecipes(recipes.map(recipe => recipe.id));

      if (nextRecipes.length === 0) {
        setLoadMoreErrorMessage('No more unique recipes were returned right now.');
        return;
      }

      setRecipes(currentRecipes => [...currentRecipes, ...nextRecipes]);
    } catch (error) {
      setLoadMoreErrorMessage(getApiErrorMessage(error));
    } finally {
      setIsLoadingMore(false);
    }
  }, [recipes]);

  if (isLoading) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.stateContainer}>
          <ActivityIndicator size="large" color="#5269C4" />
          <Text style={styles.stateText}>Loading recipes...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (errorMessage && recipes.length === 0) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.stateContainer}>
          <ErrorMessage
            message={errorMessage}
            actionLabel="Try again"
            onAction={loadRecipes}
            messageStyle={styles.stateText}
          />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        {recipes.map(recipe => (
          <RecipeCard
            key={recipe.id}
            title={recipe.title}
            author={recipe.author}
            description={recipe.description}
            image={recipe.image}
            authorAvatar={recipe.authorAvatar}
            rating={recipe.rating}
            imageRating={recipe.imageRating}
            duration={recipe.duration}
            difficulty={recipe.difficulty}
            onPress={() =>
              navigation.navigate(ROUTES.DETAILS, { recipeId: recipe.id })
            }
          />
        ))}

        {loadMoreErrorMessage ? (
          <ErrorMessage
            message={loadMoreErrorMessage}
            containerStyle={styles.loadMoreErrorContainer}
            messageStyle={styles.loadMoreErrorText}
          />
        ) : null}

        <Pressable
          style={[
            styles.loadMoreButton,
            isLoadingMore && styles.loadMoreButtonDisabled,
          ]}
          onPress={handleLoadMore}
          disabled={isLoadingMore}
        >
          {isLoadingMore ? (
            <ActivityIndicator size="small" color="#FFFFFF" />
          ) : (
            <Text style={styles.loadMoreButtonText}>Load more</Text>
          )}
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8F8F4',
  },
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
    paddingLeft: 24,
    paddingRight: 24,
    paddingTop: 12,
    paddingBottom: 20,
  },
  stateContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
    gap: 16,
  },
  stateText: {
    color: '#3A3A40',
    fontSize: 16,
    lineHeight: 22,
    textAlign: 'center',
  },
  loadMoreButton: {
    width: '100%',
    backgroundColor: '#FF6B3D',
    borderRadius: 999,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 6,
  },
  loadMoreButtonDisabled: {
    opacity: 0.72,
  },
  loadMoreButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  loadMoreErrorText: {
    color: '#B54F34',
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
    paddingHorizontal: 8,
  },
  loadMoreErrorContainer: {
    gap: 0,
  },
});

export default HomeScreen;
