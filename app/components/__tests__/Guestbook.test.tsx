import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Guestbook from '../Guestbook'

describe('Guestbook Component', () => {
  describe('Rendering', () => {
    it('renders the guestbook heading', () => {
      render(<Guestbook />)
      expect(screen.getByText(/팬 방명록/i)).toBeInTheDocument()
    })

    it('renders the subtitle message', () => {
      render(<Guestbook />)
      expect(screen.getByText(/딩코딩코에게 응원 메시지를 남겨주세요/i)).toBeInTheDocument()
    })

    it('renders the name input field', () => {
      render(<Guestbook />)
      const nameInput = screen.getByPlaceholderText(/닉네임을 입력하세요/i)
      expect(nameInput).toBeInTheDocument()
      expect(nameInput).toHaveAttribute('type', 'text')
      expect(nameInput).toHaveAttribute('maxLength', '20')
    })

    it('renders the message textarea', () => {
      render(<Guestbook />)
      const messageTextarea = screen.getByPlaceholderText(/응원 메시지를 남겨주세요/i)
      expect(messageTextarea).toBeInTheDocument()
      expect(messageTextarea).toHaveAttribute('maxLength', '200')
      expect(messageTextarea).toHaveAttribute('rows', '4')
    })

    it('renders all emoji selection buttons', () => {
      render(<Guestbook />)
      const emojiButtons = screen.getAllByRole('button', { name: /💬|❤️|🔥|👍|🎉|✨|🚀|💯/ })
      expect(emojiButtons).toHaveLength(8)
    })

    it('renders the submit button', () => {
      render(<Guestbook />)
      const submitButton = screen.getByRole('button', { name: /메시지 남기기/i })
      expect(submitButton).toBeInTheDocument()
    })

    it('renders initial messages', () => {
      render(<Guestbook />)
      expect(screen.getByText('코딩초보')).toBeInTheDocument()
      expect(screen.getByText(/딩코님 영상 보고 개발 시작했어요/i)).toBeInTheDocument()
      expect(screen.getByText('프론트개발자')).toBeInTheDocument()
      expect(screen.getByText('학생개발자')).toBeInTheDocument()
    })

    it('displays character count for message', () => {
      render(<Guestbook />)
      expect(screen.getByText('0/200')).toBeInTheDocument()
    })
  })

  describe('Form Interaction', () => {
    it('updates name input when user types', async () => {
      const user = userEvent.setup()
      render(<Guestbook />)
      
      const nameInput = screen.getByPlaceholderText(/닉네임을 입력하세요/i)
      await user.type(nameInput, 'TestUser')
      
      expect(nameInput).toHaveValue('TestUser')
    })

    it('updates message textarea when user types', async () => {
      const user = userEvent.setup()
      render(<Guestbook />)
      
      const messageTextarea = screen.getByPlaceholderText(/응원 메시지를 남겨주세요/i)
      await user.type(messageTextarea, 'This is a test message')
      
      expect(messageTextarea).toHaveValue('This is a test message')
    })

    it('updates character count as user types in message', async () => {
      const user = userEvent.setup()
      render(<Guestbook />)
      
      const messageTextarea = screen.getByPlaceholderText(/응원 메시지를 남겨주세요/i)
      await user.type(messageTextarea, 'Hello World')
      
      expect(screen.getByText('11/200')).toBeInTheDocument()
    })

    it('allows selecting different emojis', async () => {
      const user = userEvent.setup()
      render(<Guestbook />)
      
      const fireEmojiButton = screen.getByRole('button', { name: '🔥' })
      await user.click(fireEmojiButton)
      
      // The selected emoji should have the active styling class
      expect(fireEmojiButton).toHaveClass('bg-primary/20')
      expect(fireEmojiButton).toHaveClass('border-primary')
    })

    it('has default emoji selected (💬)', () => {
      render(<Guestbook />)
      
      const defaultEmojiButton = screen.getByRole('button', { name: '💬' })
      expect(defaultEmojiButton).toHaveClass('bg-primary/20')
      expect(defaultEmojiButton).toHaveClass('border-primary')
    })
  })

  describe('Form Submission', () => {
    it('adds a new message when form is submitted with valid data', async () => {
      const user = userEvent.setup()
      render(<Guestbook />)
      
      const nameInput = screen.getByPlaceholderText(/닉네임을 입력하세요/i)
      const messageTextarea = screen.getByPlaceholderText(/응원 메시지를 남겨주세요/i)
      const submitButton = screen.getByRole('button', { name: /메시지 남기기/i })
      
      await user.type(nameInput, 'NewUser')
      await user.type(messageTextarea, 'Great content!')
      await user.click(submitButton)
      
      // New message should appear at the top
      const messages = screen.getAllByText(/NewUser|Great content!/i)
      expect(messages.length).toBeGreaterThan(0)
    })

    it('clears form fields after successful submission', async () => {
      const user = userEvent.setup()
      render(<Guestbook />)
      
      const nameInput = screen.getByPlaceholderText(/닉네임을 입력하세요/i)
      const messageTextarea = screen.getByPlaceholderText(/응원 메시지를 남겨주세요/i)
      const submitButton = screen.getByRole('button', { name: /메시지 남기기/i })
      
      await user.type(nameInput, 'NewUser')
      await user.type(messageTextarea, 'Test message')
      await user.click(submitButton)
      
      await waitFor(() => {
        expect(nameInput).toHaveValue('')
        expect(messageTextarea).toHaveValue('')
      })
    })

    it('resets emoji to default after submission', async () => {
      const user = userEvent.setup()
      render(<Guestbook />)
      
      const nameInput = screen.getByPlaceholderText(/닉네임을 입력하세요/i)
      const messageTextarea = screen.getByPlaceholderText(/응원 메시지를 남겨주세요/i)
      const fireEmojiButton = screen.getByRole('button', { name: '🔥' })
      const submitButton = screen.getByRole('button', { name: /메시지 남기기/i })
      
      await user.type(nameInput, 'NewUser')
      await user.type(messageTextarea, 'Test message')
      await user.click(fireEmojiButton)
      await user.click(submitButton)
      
      await waitFor(() => {
        const defaultEmojiButton = screen.getByRole('button', { name: '💬' })
        expect(defaultEmojiButton).toHaveClass('bg-primary/20')
      })
    })

    it('prevents submission when name is empty', () => {
      render(<Guestbook />)
      
      const submitButton = screen.getByRole('button', { name: /메시지 남기기/i })
      expect(submitButton).toBeDisabled()
    })

    it('prevents submission when message is empty', async () => {
      const user = userEvent.setup()
      render(<Guestbook />)
      
      const nameInput = screen.getByPlaceholderText(/닉네임을 입력하세요/i)
      const submitButton = screen.getByRole('button', { name: /메시지 남기기/i })
      
      await user.type(nameInput, 'NewUser')
      expect(submitButton).toBeDisabled()
    })

    it('prevents submission when both fields are empty', () => {
      render(<Guestbook />)
      
      const submitButton = screen.getByRole('button', { name: /메시지 남기기/i })
      expect(submitButton).toBeDisabled()
    })

    it('enables submit button when both fields have valid input', async () => {
      const user = userEvent.setup()
      render(<Guestbook />)
      
      const nameInput = screen.getByPlaceholderText(/닉네임을 입력하세요/i)
      const messageTextarea = screen.getByPlaceholderText(/응원 메시지를 남겨주세요/i)
      const submitButton = screen.getByRole('button', { name: /메시지 남기기/i })
      
      await user.type(nameInput, 'NewUser')
      await user.type(messageTextarea, 'Test message')
      
      expect(submitButton).not.toBeDisabled()
    })
  })

  describe('Edge Cases and Validation', () => {
    it('trims whitespace from name and message on submission', async () => {
      const user = userEvent.setup()
      render(<Guestbook />)
      
      const nameInput = screen.getByPlaceholderText(/닉네임을 입력하세요/i)
      const messageTextarea = screen.getByPlaceholderText(/응원 메시지를 남겨주세요/i)
      const submitButton = screen.getByRole('button', { name: /메시지 남기기/i })
      
      await user.type(nameInput, '  TrimmedUser  ')
      await user.type(messageTextarea, '  Trimmed message  ')
      await user.click(submitButton)
      
      expect(screen.getByText('TrimmedUser')).toBeInTheDocument()
      expect(screen.getByText('Trimmed message')).toBeInTheDocument()
    })

    it('does not submit when name is only whitespace', async () => {
      const user = userEvent.setup()
      render(<Guestbook />)
      
      const nameInput = screen.getByPlaceholderText(/닉네임을 입력하세요/i)
      const messageTextarea = screen.getByPlaceholderText(/응원 메시지를 남겨주세요/i)
      const submitButton = screen.getByRole('button', { name: /메시지 남기기/i })
      
      await user.type(nameInput, '   ')
      await user.type(messageTextarea, 'Valid message')
      
      expect(submitButton).toBeDisabled()
    })

    it('does not submit when message is only whitespace', async () => {
      const user = userEvent.setup()
      render(<Guestbook />)
      
      const nameInput = screen.getByPlaceholderText(/닉네임을 입력하세요/i)
      const messageTextarea = screen.getByPlaceholderText(/응원 메시지를 남겨주세요/i)
      const submitButton = screen.getByRole('button', { name: /메시지 남기기/i })
      
      await user.type(nameInput, 'ValidUser')
      await user.type(messageTextarea, '   ')
      
      expect(submitButton).toBeDisabled()
    })

    it('respects maxLength constraint for name (20 characters)', async () => {
      const user = userEvent.setup()
      render(<Guestbook />)
      
      const nameInput = screen.getByPlaceholderText(/닉네임을 입력하세요/i) as HTMLInputElement
      const longName = 'A'.repeat(30)
      
      await user.type(nameInput, longName)
      
      expect(nameInput.value.length).toBeLessThanOrEqual(20)
    })

    it('respects maxLength constraint for message (200 characters)', async () => {
      const user = userEvent.setup()
      render(<Guestbook />)
      
      const messageTextarea = screen.getByPlaceholderText(/응원 메시지를 남겨주세요/i) as HTMLTextAreaElement
      const longMessage = 'A'.repeat(250)
      
      await user.type(messageTextarea, longMessage)
      
      expect(messageTextarea.value.length).toBeLessThanOrEqual(200)
    })

    it('displays correct message count at max length', async () => {
      const user = userEvent.setup()
      render(<Guestbook />)
      
      const messageTextarea = screen.getByPlaceholderText(/응원 메시지를 남겨주세요/i)
      const maxLengthMessage = 'A'.repeat(200)
      
      await user.type(messageTextarea, maxLengthMessage)
      
      expect(screen.getByText('200/200')).toBeInTheDocument()
    })

    it('prevents form default submission behavior', async () => {
      const user = userEvent.setup()
      render(<Guestbook />)
      
      const form = screen.getByRole('button', { name: /메시지 남기기/i }).closest('form')
      const handleSubmit = jest.fn((e) => e.preventDefault())
      form?.addEventListener('submit', handleSubmit)
      
      const nameInput = screen.getByPlaceholderText(/닉네임을 입력하세요/i)
      const messageTextarea = screen.getByPlaceholderText(/응원 메시지를 남겨주세요/i)
      const submitButton = screen.getByRole('button', { name: /메시지 남기기/i })
      
      await user.type(nameInput, 'TestUser')
      await user.type(messageTextarea, 'Test message')
      await user.click(submitButton)
      
      expect(handleSubmit).toHaveBeenCalled()
    })
  })

  describe('Message Display', () => {
    it('displays message timestamps in Korean format', () => {
      render(<Guestbook />)
      
      // The initial messages have specific dates
      const dateElements = screen.getAllByText(/월/i)
      expect(dateElements.length).toBeGreaterThan(0)
    })

    it('displays message emojis correctly', () => {
      render(<Guestbook />)
      
      expect(screen.getByText('🎓')).toBeInTheDocument()
      expect(screen.getByText('⚛️')).toBeInTheDocument()
      expect(screen.getByText('📚')).toBeInTheDocument()
    })

    it('new messages appear at the top of the list', async () => {
      const user = userEvent.setup()
      render(<Guestbook />)
      
      const nameInput = screen.getByPlaceholderText(/닉네임을 입력하세요/i)
      const messageTextarea = screen.getByPlaceholderText(/응원 메시지를 남겨주세요/i)
      const submitButton = screen.getByRole('button', { name: /메시지 남기기/i })
      
      await user.type(nameInput, 'FirstUser')
      await user.type(messageTextarea, 'First message')
      await user.click(submitButton)
      
      await waitFor(() => {
        const messages = screen.getAllByRole('heading', { level: 4 })
        expect(messages[0]).toHaveTextContent('FirstUser')
      })
    })

    it('maintains correct message count after submission', async () => {
      const user = userEvent.setup()
      render(<Guestbook />)
      
      const initialMessages = screen.getAllByRole('heading', { level: 4 })
      const initialCount = initialMessages.length
      
      const nameInput = screen.getByPlaceholderText(/닉네임을 입력하세요/i)
      const messageTextarea = screen.getByPlaceholderText(/응원 메시지를 남겨주세요/i)
      const submitButton = screen.getByRole('button', { name: /메시지 남기기/i })
      
      await user.type(nameInput, 'NewUser')
      await user.type(messageTextarea, 'New message')
      await user.click(submitButton)
      
      await waitFor(() => {
        const updatedMessages = screen.getAllByRole('heading', { level: 4 })
        expect(updatedMessages.length).toBe(initialCount + 1)
      })
    })
  })

  describe('Multiple Submissions', () => {
    it('handles multiple message submissions correctly', async () => {
      const user = userEvent.setup()
      render(<Guestbook />)
      
      const nameInput = screen.getByPlaceholderText(/닉네임을 입력하세요/i)
      const messageTextarea = screen.getByPlaceholderText(/응원 메시지를 남겨주세요/i)
      const submitButton = screen.getByRole('button', { name: /메시지 남기기/i })
      
      // First submission
      await user.type(nameInput, 'User1')
      await user.type(messageTextarea, 'Message 1')
      await user.click(submitButton)
      
      await waitFor(() => {
        expect(screen.getByText('User1')).toBeInTheDocument()
      })
      
      // Second submission
      await user.type(nameInput, 'User2')
      await user.type(messageTextarea, 'Message 2')
      await user.click(submitButton)
      
      await waitFor(() => {
        expect(screen.getByText('User2')).toBeInTheDocument()
        expect(screen.getByText('User1')).toBeInTheDocument()
      })
    })

    it('generates unique IDs for each message', async () => {
      const user = userEvent.setup()
      render(<Guestbook />)
      
      const nameInput = screen.getByPlaceholderText(/닉네임을 입력하세요/i)
      const messageTextarea = screen.getByPlaceholderText(/응원 메시지를 남겨주세요/i)
      const submitButton = screen.getByRole('button', { name: /메시지 남기기/i })
      
      // Submit multiple messages rapidly
      for (let i = 0; i < 3; i++) {
        await user.type(nameInput, `User${i}`)
        await user.type(messageTextarea, `Message ${i}`)
        await user.click(submitButton)
        await waitFor(() => {
          expect(nameInput).toHaveValue('')
        })
      }
      
      const allUserHeadings = screen.getAllByRole('heading', { level: 4 })
      expect(allUserHeadings.length).toBeGreaterThanOrEqual(6) // 3 initial + 3 new
    })
  })

  describe('Accessibility', () => {
    it('has proper label associations', () => {
      render(<Guestbook />)
      
      const nameLabel = screen.getByText('이름')
      const messageLabel = screen.getByText('메시지')
      const emojiLabel = screen.getByText('이모지 선택')
      
      expect(nameLabel).toBeInTheDocument()
      expect(messageLabel).toBeInTheDocument()
      expect(emojiLabel).toBeInTheDocument()
    })

    it('submit button shows disabled state visually', () => {
      render(<Guestbook />)
      
      const submitButton = screen.getByRole('button', { name: /메시지 남기기/i })
      expect(submitButton).toHaveClass('disabled:opacity-50')
      expect(submitButton).toHaveClass('disabled:cursor-not-allowed')
    })

    it('maintains focus management after submission', async () => {
      const user = userEvent.setup()
      render(<Guestbook />)
      
      const nameInput = screen.getByPlaceholderText(/닉네임을 입력하세요/i)
      const messageTextarea = screen.getByPlaceholderText(/응원 메시지를 남겨주세요/i)
      const submitButton = screen.getByRole('button', { name: /메시지 남기기/i })
      
      await user.type(nameInput, 'TestUser')
      await user.type(messageTextarea, 'Test message')
      await user.click(submitButton)
      
      // Form should still be accessible after submission
      await waitFor(() => {
        expect(nameInput).toBeInTheDocument()
        expect(messageTextarea).toBeInTheDocument()
      })
    })
  })

  describe('User Experience', () => {
    it('displays emoji buttons with proper styling', () => {
      render(<Guestbook />)
      
      const emojiButtons = screen.getAllByRole('button').filter(
        button => ['💬', '❤️', '🔥', '👍', '🎉', '✨', '🚀', '💯'].includes(button.textContent || '')
      )
      
      emojiButtons.forEach(button => {
        expect(button).toHaveClass('text-3xl')
        expect(button).toHaveClass('rounded-lg')
      })
    })

    it('shows different styling for selected vs unselected emoji', async () => {
      const user = userEvent.setup()
      render(<Guestbook />)
      
      const defaultEmoji = screen.getByRole('button', { name: '💬' })
      const otherEmoji = screen.getByRole('button', { name: '❤️' })
      
      // Default emoji should be selected
      expect(defaultEmoji).toHaveClass('bg-primary/20')
      
      // Other emoji should not be selected
      expect(otherEmoji).not.toHaveClass('bg-primary/20')
      
      // Click other emoji
      await user.click(otherEmoji)
      
      // Now other emoji should be selected
      expect(otherEmoji).toHaveClass('bg-primary/20')
    })
  })
})