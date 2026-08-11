export default ({ config }) => ({
  ...config,
  extra: {
    ...(config.extra ?? {}),
    appwriteEndpoint:
      process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT ??
      config.extra?.appwriteEndpoint,
    appwriteProjectId:
      process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID ??
      config.extra?.appwriteProjectId,
    appwriteDatabaseId:
      process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID ??
      config.extra?.appwriteDatabaseId,
    appwriteCollectionId:
      process.env.EXPO_PUBLIC_APPWRITE_COLLECTION_ID ??
      config.extra?.appwriteCollectionId,
    appwritePlatform:
      process.env.EXPO_PUBLIC_APPWRITE_PLATFORM ??
      config.extra?.appwritePlatform,
    movieApiKey:
      process.env.EXPO_PUBLIC_MOVIE_API_KEY ?? config.extra?.movieApiKey,
  },
});
