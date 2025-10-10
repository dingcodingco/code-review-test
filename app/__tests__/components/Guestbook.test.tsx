import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Guestbook from '../../components/Guestbook'

describe('Guestbook Component', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('Rendering', () => {
    it('should render the guestbook title', () => {
      render(<Guestbook />)
      expect(screen.getByText('팬 방명록 💌')).toBeInTheDocument()
    })

    it('should render the subtitle', () => {
      render(<Guestbook />)
      expect(screen.getByText('딩코딩코에게 응원 메시지를 남겨주세요!')).toBeInTheDocument()
    })

    it('should render the form with all input fields', () => {
      render(<Guestbook />)
      expect(screen.getByPlaceholderText('닉네임을 입력하세요')).toBeInTheDocument()
      expect(screen.getByPlaceholderText('응원 메시지를 남겨주세요 💬')).toBeInTheDocument()
    })

    it('should render emoji selection buttons', () => {
      render(<Guestbook />)
      const emojis = ['💬', '❤️', '🔥', '👍', '🎉', '✨', '🚀', '💯']
      emojis.forEach(emoji => {
        expect(screen.getByText(emoji)).toBeInTheDocument()
      })
    })

    it('should render initial messages', () => {
      render(<Guestbook />)
      expect(screen.getByText('코딩초보')).toBeInTheDocument()
      expect(screen.getByText('프론트개발자')).toBeInTheDocument()
      expect(screen.getByText('학생개발자')).toBeInTheDocument()
    })

    it('should render submit button', () => {
      render(<Guestbook />)
      expect(screen.getByRole('button', { name: /메시지 남기기/i })).toBeInTheDocument()
    })
  })

  describe('Form Inputs', () => {
    it('should allow typing in name input', async () => {
      const user = userEvent.setup()
      render(<Guestbook />)
      const nameInput = screen.getByPlaceholderText('닉네임을 입력하세요') as HTMLInputElement
      
      await user.type(nameInput, '테스트유저')
      expect(nameInput.value).toBe('테스트유저')
    })

    it('should allow typing in message textarea', async () => {
      const user = userEvent.setup()
      render(<Guestbook />)
      const messageInput = screen.getByPlaceholderText('응원 메시지를 남겨주세요 💬') as HTMLTextAreaElement
      
      await user.type(messageInput, '좋은 영상 감사합니다!')
      expect(messageInput.value).toBe('좋은 영상 감사합니다!')
    })

    it('should enforce maxLength of 20 for name', () => {
      render(<Guestbook />)
      const nameInput = screen.getByPlaceholderText('닉네임을 입력하세요') as HTMLInputElement
      expect(nameInput.maxLength).toBe(20)
    })

    it('should enforce maxLength of 200 for message', () => {
      render(<Guestbook />)
      const messageInput = screen.getByPlaceholderText('응원 메시지를 남겨주세요 💬') as HTMLTextAreaElement
      expect(messageInput.maxLength).toBe(200)
    })

    it('should display character count for message', async () => {
      const user = userEvent.setup()
      render(<Guestbook />)
      const messageInput = screen.getByPlaceholderText('응원 메시지를 남겨주세요 💬')
      
      expect(screen.getByText('0/200')).toBeInTheDocument()
      
      await user.type(messageInput, '테스트')
      expect(screen.getByText('3/200')).toBeInTheDocument()
    })
  })

  describe('Emoji Selection', () => {
    it('should have default emoji selected', () => {
      render(<Guestbook />)
      const defaultEmoji = screen.getByText('💬').closest('button')
      expect(defaultEmoji).toHaveClass('bg-primary/20')
    })

    it('should allow selecting different emoji', async () => {
      const user = userEvent.setup()
      render(<Guestbook />)
      const heartEmoji = screen.getByText('❤️')
      
      await user.click(heartEmoji)
      expect(heartEmoji.closest('button')).toHaveClass('bg-primary/20')
    })

    it('should only have one emoji selected at a time', async () => {
      const user = userEvent.setup()
      render(<Guestbook />)
      
      const fireEmoji = screen.getByText('🔥')
      await user.click(fireEmoji)
      
      const selectedEmojis = screen.getAllByRole('button')
        .filter(btn => btn.className.includes('bg-primary/20'))
        .filter(btn => ['💬', '❤️', '🔥', '👍', '🎉', '✨', '🚀', '💯'].some(e => btn.textContent === e))
      
      expect(selectedEmojis.length).toBe(1)
    })
  })

  describe('Form Submission', () => {
    it('should disable submit button when form is empty', () => {
      render(<Guestbook />)
      const submitButton = screen.getByRole('button', { name: /메시지 남기기/i })
      expect(submitButton).toBeDisabled()
    })

    it('should disable submit button when only name is filled', async () => {
      const user = userEvent.setup()
      render(<Guestbook />)
      const nameInput = screen.getByPlaceholderText('닉네임을 입력하세요')
      const submitButton = screen.getByRole('button', { name: /메시지 남기기/i })
      
      await user.type(nameInput, '테스트유저')
      expect(submitButton).toBeDisabled()
    })

    it('should disable submit button when only message is filled', async () => {
      const user = userEvent.setup()
      render(<Guestbook />)
      const messageInput = screen.getByPlaceholderText('응원 메시지를 남겨주세요 💬')
      const submitButton = screen.getByRole('button', { name: /메시지 남기기/i })
      
      await user.type(messageInput, '테스트 메시지')
      expect(submitButton).toBeDisabled()
    })

    it('should enable submit button when both name and message are filled', async () => {
      const user = userEvent.setup()
      render(<Guestbook />)
      const nameInput = screen.getByPlaceholderText('닉네임을 입력하세요')
      const messageInput = screen.getByPlaceholderText('응원 메시지를 남겨주세요 💬')
      const submitButton = screen.getByRole('button', { name: /메시지 남기기/i })
      
      await user.type(nameInput, '테스트유저')
      await user.type(messageInput, '테스트 메시지')
      
      expect(submitButton).not.toBeDisabled()
    })

    it('should add new message when form is submitted', async () => {
      const user = userEvent.setup()
      render(<Guestbook />)
      const nameInput = screen.getByPlaceholderText('닉네임을 입력하세요')
      const messageInput = screen.getByPlaceholderText('응원 메시지를 남겨주세요 💬')
      const submitButton = screen.getByRole('button', { name: /메시지 남기기/i })
      
      await user.type(nameInput, '새유저')
      await user.type(messageInput, '새로운 메시지입니다')
      await user.click(submitButton)
      
      await waitFor(() => {
        expect(screen.getByText('새유저')).toBeInTheDocument()
        expect(screen.getByText('새로운 메시지입니다')).toBeInTheDocument()
      })
    })

    it('should clear form after successful submission', async () => {
      const user = userEvent.setup()
      render(<Guestbook />)
      const nameInput = screen.getByPlaceholderText('닉네임을 입력하세요') as HTMLInputElement
      const messageInput = screen.getByPlaceholderText('응원 메시지를 남겨주세요 💬') as HTMLTextAreaElement
      const submitButton = screen.getByRole('button', { name: /메시지 남기기/i })
      
      await user.type(nameInput, '테스트')
      await user.type(messageInput, '테스트 메시지')
      await user.click(submitButton)
      
      await waitFor(() => {
        expect(nameInput.value).toBe('')
        expect(messageInput.value).toBe('')
      })
    })

    it('should reset emoji to default after submission', async () => {
      const user = userEvent.setup()
      render(<Guestbook />)
      const nameInput = screen.getByPlaceholderText('닉네임을 입력하세요')
      const messageInput = screen.getByPlaceholderText('응원 메시지를 남겨주세요 💬')
      const heartEmoji = screen.getByText('❤️')
      const submitButton = screen.getByRole('button', { name: /메시지 남기기/i })
      
      await user.type(nameInput, '테스트')
      await user.type(messageInput, '테스트 메시지')
      await user.click(heartEmoji)
      await user.click(submitButton)
      
      await waitFor(() => {
        const defaultEmoji = screen.getByText('💬').closest('button')
        expect(defaultEmoji).toHaveClass('bg-primary/20')
      })
    })

    it('should add new messages to the top of the list', async () => {
      const user = userEvent.setup()
      render(<Guestbook />)
      const nameInput = screen.getByPlaceholderText('닉네임을 입력하세요')
      const messageInput = screen.getByPlaceholderText('응원 메시지를 남겨주세요 💬')
      const submitButton = screen.getByRole('button', { name: /메시지 남기기/i })
      
      await user.type(nameInput, 'FirstUser')
      await user.type(messageInput, 'First Message')
      await user.click(submitButton)
      
      await waitFor(() => {
        const messages = screen.getAllByText(/User|개발자/)
        const firstMessage = messages[0]
        expect(firstMessage.textContent).toContain('FirstUser')
      })
    })

    it('should prevent submission with only whitespace', async () => {
      const user = userEvent.setup()
      render(<Guestbook />)
      const nameInput = screen.getByPlaceholderText('닉네임을 입력하세요')
      const messageInput = screen.getByPlaceholderText('응원 메시지를 남겨주세요 💬')
      const submitButton = screen.getByRole('button', { name: /메시지 남기기/i })
      
      await user.type(nameInput, '   ')
      await user.type(messageInput, '   ')
      
      expect(submitButton).toBeDisabled()
    })

    it('should trim whitespace from name and message', async () => {
      const user = userEvent.setup()
      render(<Guestbook />)
      const nameInput = screen.getByPlaceholderText('닉네임을 입력하세요')
      const messageInput = screen.getByPlaceholderText('응원 메시지를 남겨주세요 💬')
      const submitButton = screen.getByRole('button', { name: /메시지 남기기/i })
      
      await user.type(nameInput, '  테스트유저  ')
      await user.type(messageInput, '  테스트 메시지  ')
      await user.click(submitButton)
      
      await waitFor(() => {
        expect(screen.getByText('테스트유저')).toBeInTheDocument()
        expect(screen.getByText('테스트 메시지')).toBeInTheDocument()
      })
    })
  })

  describe('Message Display', () => {
    it('should display message with correct emoji', async () => {
      const user = userEvent.setup()
      render(<Guestbook />)
      const nameInput = screen.getByPlaceholderText('닉네임을 입력하세요')
      const messageInput = screen.getByPlaceholderText('응원 메시지를 남겨주세요 💬')
      const rocketEmoji = screen.getByText('🚀')
      const submitButton = screen.getByRole('button', { name: /메시지 남기기/i })
      
      await user.click(rocketEmoji)
      await user.type(nameInput, '테스트')
      await user.type(messageInput, '테스트')
      await user.click(submitButton)
      
      await waitFor(() => {
        const messageCards = screen.getAllByText('🚀')
        expect(messageCards.length).toBeGreaterThan(1) // One in selector, one in message
      })
    })

    it('should display formatted date', () => {
      render(<Guestbook />)
      // Check if dates are displayed in Korean format
      const dates = screen.getAllByText(/\d+월|\d+일/)
      expect(dates.length).toBeGreaterThan(0)
    })

    it('should display all initial messages', () => {
      render(<Guestbook />)
      expect(screen.getByText('딩코님 영상 보고 개발 시작했어요! 감사합니다 🙏')).toBeInTheDocument()
      expect(screen.getByText('React 튜토리얼 최고입니다! 실무에 바로 적용했어요')).toBeInTheDocument()
      expect(screen.getByText('설명이 너무 쉽고 재밌어요. 매일 보고 있습니다!')).toBeInTheDocument()
    })
  })

  describe('Accessibility', () => {
    it('should have accessible form labels', () => {
      render(<Guestbook />)
      expect(screen.getByText('이름')).toBeInTheDocument()
      expect(screen.getByText('메시지')).toBeInTheDocument()
      expect(screen.getByText('이모지 선택')).toBeInTheDocument()
    })

    it('should have proper button types', () => {
      render(<Guestbook />)
      const submitButton = screen.getByRole('button', { name: /메시지 남기기/i })
      expect(submitButton).toHaveAttribute('type', 'submit')
      
      const emojiButtons = screen.getAllByRole('button').filter(btn => 
        ['💬', '❤️', '🔥', '👍', '🎉', '✨', '🚀', '💯'].includes(btn.textContent || '')
      )
      emojiButtons.forEach(btn => {
        expect(btn).toHaveAttribute('type', 'button')
      })
    })

    it('should prevent form default submission', async () => {
      const user = userEvent.setup()
      render(<Guestbook />)
      const form = screen.getByRole('button', { name: /메시지 남기기/i }).closest('form')
      const nameInput = screen.getByPlaceholderText('닉네임을 입력하세요')
      const messageInput = screen.getByPlaceholderText('응원 메시지를 남겨주세요 💬')
      
      await user.type(nameInput, '테스트')
      await user.type(messageInput, '테스트')
      
      const submitEvent = new Event('submit', { bubbles: true, cancelable: true })
      const preventDefault = jest.fn()
      Object.defineProperty(submitEvent, 'preventDefault', {
        value: preventDefault,
      })
      
      form?.dispatchEvent(submitEvent)
      expect(preventDefault).toHaveBeenCalled()
    })
  })

  describe('Edge Cases', () => {
    it('should handle rapid submissions', async () => {
      const user = userEvent.setup()
      render(<Guestbook />)
      const nameInput = screen.getByPlaceholderText('닉네임을 입력하세요')
      const messageInput = screen.getByPlaceholderText('응원 메시지를 남겨주세요 💬')
      const submitButton = screen.getByRole('button', { name: /메시지 남기기/i })
      
      for (let i = 0; i < 3; i++) {
        await user.type(nameInput, `User${i}`)
        await user.type(messageInput, `Message${i}`)
        await user.click(submitButton)
      }
      
      await waitFor(() => {
        expect(screen.getByText('User2')).toBeInTheDocument()
        expect(screen.getByText('Message2')).toBeInTheDocument()
      })
    })

    it('should handle special characters in name', async () => {
      const user = userEvent.setup()
      render(<Guestbook />)
      const nameInput = screen.getByPlaceholderText('닉네임을 입력하세요')
      const messageInput = screen.getByPlaceholderText('응원 메시지를 남겨주세요 💬')
      const submitButton = screen.getByRole('button', { name: /메시지 남기기/i })
      
      await user.type(nameInput, '<script>alert("xss")</script>')
      await user.type(messageInput, 'Test message')
      await user.click(submitButton)
      
      await waitFor(() => {
        expect(screen.getByText('<script>alert("xss")</script>')).toBeInTheDocument()
      })
    })

    it('should handle very long messages at limit', async () => {
      const user = userEvent.setup()
      render(<Guestbook />)
      const nameInput = screen.getByPlaceholderText('닉네임을 입력하세요')
      const messageInput = screen.getByPlaceholderText('응원 메시지를 남겨주세요 💬') as HTMLTextAreaElement
      const submitButton = screen.getByRole('button', { name: /메시지 남기기/i })
      
      const longMessage = 'a'.repeat(200)
      await user.type(nameInput, 'Test')
      await user.type(messageInput, longMessage)
      await user.click(submitButton)
      
      await waitFor(() => {
        expect(screen.getByText(longMessage)).toBeInTheDocument()
      })
    })

    it('should handle maximum name length', async () => {
      const user = userEvent.setup()
      render(<Guestbook />)
      const nameInput = screen.getByPlaceholderText('닉네임을 입력하세요') as HTMLInputElement
      
      const longName = 'a'.repeat(25) // Try to exceed max length
      await user.type(nameInput, longName)
      
      expect(nameInput.value.length).toBeLessThanOrEqual(20)
    })
  })
})