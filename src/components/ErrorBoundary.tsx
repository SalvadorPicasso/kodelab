import { Component, type ErrorInfo, type ReactNode } from 'react'
import { ErrorPage } from '../pages/ErrorPage'

interface ErrorBoundaryProps {
  children: ReactNode
  onNavigateHome: () => void
}

interface ErrorBoundaryState {
  hasError: boolean
  message: string
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false, message: '' }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, message: error.message }
  }

  componentDidCatch(_error: Error, _info: ErrorInfo): void {
    // Error UI is rendered cleanly via state.
  }

  render() {
    if (this.state.hasError) {
      return (
        <ErrorPage
          code="500"
          errorDetail={this.state.message}
          onNavigate={(path) => {
            this.setState({ hasError: false, message: '' })
            if (path === '/') this.props.onNavigateHome()
          }}
          onRetry={() => this.setState({ hasError: false, message: '' })}
        />
      )
    }
    return this.props.children
  }
}
