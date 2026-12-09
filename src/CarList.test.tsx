import { describe, test, expect } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import '@testing-library/jest-dom/vitest'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { BrowserRouter } from 'react-router-dom'
import CarList from './components/CarList'

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: false } },
})

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <QueryClientProvider client={queryClient}>
    <BrowserRouter>{children}</BrowserRouter>
  </QueryClientProvider>
)

describe('CarList tests', () => {
  test('component renders loading state', () => {
    render(<CarList />, { wrapper })
    expect(screen.getByRole('progressbar')).toBeInTheDocument()
  })

  test('Cars are fetched and displayed', async () => {
    render(<CarList />, { wrapper })
    await waitFor(() => screen.getByText(/Brand/i))
    expect(screen.getByText(/Brand/i)).toBeInTheDocument()
  })
})