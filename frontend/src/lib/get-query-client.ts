import { QueryClient, defaultShouldDehydrateQuery, isServer } from '@tanstack/react-query'

// Factory — creates a fresh QueryClient with our defaults
function makeQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        // Data stays "fresh" for 60 seconds — prevents refetch on mount
        // right after server prefetch (that data is already up to date)
        staleTime: 60 * 1000,
      },
      dehydrate: {
        // Include pending queries when streaming from server to client.
        // Without this, queries that were still loading on server get lost during hydration.
        shouldDehydrateQuery: (query) =>
          defaultShouldDehydrateQuery(query) || query.state.status === 'pending',
      },
    },
  })
}

// Browser singleton — one QueryClient per browser tab
let browserQueryClient: QueryClient | undefined = undefined

export function getQueryClient() {
  if (isServer) {
    // Server: ALWAYS create a new instance per call.
    // Prevents data from one user's request leaking into another user's render.
    return makeQueryClient()
  }

  // Browser: reuse the same instance across the whole session.
  // (Create one if it doesn't exist yet — handles React Suspense edge case
  // where the tree re-renders during initial mount.)
  if (!browserQueryClient) browserQueryClient = makeQueryClient()
  return browserQueryClient
}
