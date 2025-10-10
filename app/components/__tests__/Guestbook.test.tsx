import React from 'react';
import { render, screen, fireEvent, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Guestbook from '../Guestbook';

describe('Guestbook Component', () => {
  describe('Initial Rendering', () => {
    it('renders the guestbook section with title and description', () => {
      render(<Guestbook />);
      
      expect(screen.getByText('팬 방명록 💌')).toBeInTheDocument();
      expect(screen.getByText('딩코딩코에게 응원 메시지를 남겨주세요!')).toBeInTheDocument();
    });

    it('displays the message form with all input fields', () => {
      render(<Guestbook />);
      
      expect(screen.getByLabelText('이름')).toBeInTheDocument();
      expect(screen.getByLabelText('메시지')).toBeInTheDocument();
      expect(screen.getByText('이모지 선택')).toBeInTheDocument();
    });

    it('renders all emoji options', () => {
      render(<Guestbook />);
      
      const emojis = ['💬', '❤️', '🔥', '👍', '🎉', '✨', '🚀', '💯'];
      emojis.forEach(emoji => {
        expect(screen.getByText(emoji)).toBeInTheDocument();
      });
    });

    it('displays initial messages', () => {
      render(<Guestbook />);
      
      expect(screen.getByText('코딩초보')).toBeInTheDocument();
      expect(screen.getByText('딩코님 영상 보고 개발 시작했어요! 감사합니다 🙏')).toBeInTheDocument();
      expect(screen.getByText('프론트개발자')).toBeInTheDocument();
      expect(screen.getByText('React 튜토리얼 최고입니다! 실무에 바로 적용했어요')).toBeInTheDocument();
    });

    it('submit button is disabled initially', () => {
      render(<Guestbook />);
      
      const submitButton = screen.getByRole('button', { name: /메시지 남기기/i });
      expect(submitButton).toBeDisabled();
    });
  });

  describe('Form Input Validation', () => {
    it('enables submit button when name and message are provided', async () => {
      const user = userEvent.setup();
      render(<Guestbook />);
      
      const nameInput = screen.getByPlaceholderText('닉네임을 입력하세요');
      const messageInput = screen.getByPlaceholderText('응원 메시지를 남겨주세요 💬');
      const submitButton = screen.getByRole('button', { name: /메시지 남기기/i });

      await user.type(nameInput, '테스터');
      await user.type(messageInput, '테스트 메시지입니다!');

      expect(submitButton).not.toBeDisabled();
    });

    it('keeps submit button disabled when only name is provided', async () => {
      const user = userEvent.setup();
      render(<Guestbook />);
      
      const nameInput = screen.getByPlaceholderText('닉네임을 입력하세요');
      const submitButton = screen.getByRole('button', { name: /메시지 남기기/i });

      await user.type(nameInput, '테스터');

      expect(submitButton).toBeDisabled();
    });

    it('keeps submit button disabled when only message is provided', async () => {
      const user = userEvent.setup();
      render(<Guestbook />);
      
      const messageInput = screen.getByPlaceholderText('응원 메시지를 남겨주세요 💬');
      const submitButton = screen.getByRole('button', { name: /메시지 남기기/i });

      await user.type(messageInput, '테스트 메시지');

      expect(submitButton).toBeDisabled();
    });

    it('trims whitespace from inputs', async () => {
      const user = userEvent.setup();
      render(<Guestbook />);
      
      const nameInput = screen.getByPlaceholderText('닉네임을 입력하세요');
      const messageInput = screen.getByPlaceholderText('응원 메시지를 남겨주세요 💬');
      const submitButton = screen.getByRole('button', { name: /메시지 남기기/i });

      await user.type(nameInput, '   ');
      await user.type(messageInput, '   ');

      expect(submitButton).toBeDisabled();
    });

    it('enforces name maxLength of 20 characters', async () => {
      const user = userEvent.setup();
      render(<Guestbook />);
      
      const nameInput = screen.getByPlaceholderText('닉네임을 입력하세요') as HTMLInputElement;
      
      expect(nameInput).toHaveAttribute('maxLength', '20');
    });

    it('enforces message maxLength of 200 characters', async () => {
      const user = userEvent.setup();
      render(<Guestbook />);
      
      const messageInput = screen.getByPlaceholderText('응원 메시지를 남겨주세요 💬') as HTMLTextAreaElement;
      
      expect(messageInput).toHaveAttribute('maxLength', '200');
    });

    it('displays character count for message', async () => {
      const user = userEvent.setup();
      render(<Guestbook />);
      
      const messageInput = screen.getByPlaceholderText('응원 메시지를 남겨주세요 💬');
      
      expect(screen.getByText('0/200')).toBeInTheDocument();

      await user.type(messageInput, 'Hello');
      
      expect(screen.getByText('5/200')).toBeInTheDocument();
    });
  });

  describe('Emoji Selection', () => {
    it('defaults to 💬 emoji', () => {
      render(<Guestbook />);
      
      const defaultEmoji = screen.getAllByText('💬')[0].parentElement;
      expect(defaultEmoji).toHaveClass('bg-primary/20');
    });

    it('allows selecting different emojis', async () => {
      const user = userEvent.setup();
      render(<Guestbook />);
      
      const fireEmoji = screen.getAllByText('🔥').find(el => 
        el.parentElement?.tagName === 'BUTTON'
      );
      
      if (fireEmoji?.parentElement) {
        await user.click(fireEmoji.parentElement);
        expect(fireEmoji.parentElement).toHaveClass('bg-primary/20');
      }
    });

    it('highlights selected emoji', async () => {
      const user = userEvent.setup();
      render(<Guestbook />);
      
      const heartEmoji = screen.getAllByText('❤️').find(el => 
        el.parentElement?.tagName === 'BUTTON'
      );
      
      if (heartEmoji?.parentElement) {
        await user.click(heartEmoji.parentElement);
        expect(heartEmoji.parentElement).toHaveClass('border-primary');
      }
    });
  });

  describe('Form Submission', () => {
    it('adds a new message when form is submitted', async () => {
      const user = userEvent.setup();
      render(<Guestbook />);
      
      const nameInput = screen.getByPlaceholderText('닉네임을 입력하세요');
      const messageInput = screen.getByPlaceholderText('응원 메시지를 남겨주세요 💬');
      const submitButton = screen.getByRole('button', { name: /메시지 남기기/i });

      await user.type(nameInput, '새로운 팬');
      await user.type(messageInput, '정말 멋진 콘텐츠네요!');
      await user.click(submitButton);

      await waitFor(() => {
        expect(screen.getByText('새로운 팬')).toBeInTheDocument();
        expect(screen.getByText('정말 멋진 콘텐츠네요!')).toBeInTheDocument();
      });
    });

    it('adds new message at the top of the list', async () => {
      const user = userEvent.setup();
      render(<Guestbook />);
      
      const nameInput = screen.getByPlaceholderText('닉네임을 입력하세요');
      const messageInput = screen.getByPlaceholderText('응원 메시지를 남겨주세요 💬');
      const submitButton = screen.getByRole('button', { name: /메시지 남기기/i });

      await user.type(nameInput, '최신 팬');
      await user.type(messageInput, '최신 메시지입니다');
      await user.click(submitButton);

      await waitFor(() => {
        const messages = screen.getAllByRole('heading', { level: 4 });
        expect(messages[0]).toHaveTextContent('최신 팬');
      });
    });

    it('clears form inputs after submission', async () => {
      const user = userEvent.setup();
      render(<Guestbook />);
      
      const nameInput = screen.getByPlaceholderText('닉네임을 입력하세요') as HTMLInputElement;
      const messageInput = screen.getByPlaceholderText('응원 메시지를 남겨주세요 💬') as HTMLTextAreaElement;
      const submitButton = screen.getByRole('button', { name: /메시지 남기기/i });

      await user.type(nameInput, '테스터');
      await user.type(messageInput, '테스트');
      await user.click(submitButton);

      await waitFor(() => {
        expect(nameInput.value).toBe('');
        expect(messageInput.value).toBe('');
      });
    });

    it('resets emoji selection to default after submission', async () => {
      const user = userEvent.setup();
      render(<Guestbook />);
      
      const nameInput = screen.getByPlaceholderText('닉네임을 입력하세요');
      const messageInput = screen.getByPlaceholderText('응원 메시지를 남겨주세요 💬');
      const fireEmoji = screen.getAllByText('🔥').find(el => 
        el.parentElement?.tagName === 'BUTTON'
      );
      const submitButton = screen.getByRole('button', { name: /메시지 남기기/i });

      if (fireEmoji?.parentElement) {
        await user.click(fireEmoji.parentElement);
      }
      await user.type(nameInput, '테스터');
      await user.type(messageInput, '테스트');
      await user.click(submitButton);

      await waitFor(() => {
        const defaultEmoji = screen.getAllByText('💬')[0].parentElement;
        expect(defaultEmoji).toHaveClass('bg-primary/20');
      });
    });

    it('includes selected emoji in the message', async () => {
      const user = userEvent.setup();
      render(<Guestbook />);
      
      const nameInput = screen.getByPlaceholderText('닉네임을 입력하세요');
      const messageInput = screen.getByPlaceholderText('응원 메시지를 남겨주세요 💬');
      const rocketEmoji = screen.getAllByText('🚀').find(el => 
        el.parentElement?.tagName === 'BUTTON'
      );
      const submitButton = screen.getByRole('button', { name: /메시지 남기기/i });

      if (rocketEmoji?.parentElement) {
        await user.click(rocketEmoji.parentElement);
      }
      await user.type(nameInput, '로켓팬');
      await user.type(messageInput, '로켓처럼 성장하세요!');
      await user.click(submitButton);

      await waitFor(() => {
        const messages = screen.getAllByText('🚀');
        expect(messages.length).toBeGreaterThan(1); // One in emoji selector, one in message
      });
    });

    it('generates unique ID for each message', async () => {
      const user = userEvent.setup();
      render(<Guestbook />);
      
      const nameInput = screen.getByPlaceholderText('닉네임을 입력하세요');
      const messageInput = screen.getByPlaceholderText('응원 메시지를 남겨주세요 💬');
      const submitButton = screen.getByRole('button', { name: /메시지 남기기/i });

      // Submit first message
      await user.type(nameInput, '팬1');
      await user.type(messageInput, '메시지1');
      await user.click(submitButton);

      // Submit second message
      await user.type(nameInput, '팬2');
      await user.type(messageInput, '메시지2');
      await user.click(submitButton);

      await waitFor(() => {
        expect(screen.getByText('팬1')).toBeInTheDocument();
        expect(screen.getByText('팬2')).toBeInTheDocument();
      });
    });

    it('prevents form submission on Enter key in name input', () => {
      render(<Guestbook />);
      
      const nameInput = screen.getByPlaceholderText('닉네임을 입력하세요');
      const form = nameInput.closest('form');
      
      const mockSubmit = jest.fn((e) => e.preventDefault());
      if (form) {
        form.onsubmit = mockSubmit;
      }

      fireEvent.keyDown(nameInput, { key: 'Enter', code: 'Enter', charCode: 13 });
      
      // Form should not auto-submit on Enter in input fields
      expect(mockSubmit).not.toHaveBeenCalled();
    });
  });

  describe('Message Display', () => {
    it('displays timestamp in Korean locale format', () => {
      render(<Guestbook />);
      
      const dates = screen.getAllByText(/월|일/);
      expect(dates.length).toBeGreaterThan(0);
    });

    it('displays all message components correctly', () => {
      render(<Guestbook />);
      
      // Check first message has all components
      expect(screen.getByText('코딩초보')).toBeInTheDocument();
      expect(screen.getByText('딩코님 영상 보고 개발 시작했어요! 감사합니다 🙏')).toBeInTheDocument();
      expect(screen.getByText('🎓')).toBeInTheDocument();
    });

    it('renders messages in a list format', () => {
      render(<Guestbook />);
      
      const messages = screen.getAllByRole('heading', { level: 4 });
      expect(messages.length).toBeGreaterThanOrEqual(3);
    });
  });

  describe('Edge Cases', () => {
    it('handles rapid consecutive submissions', async () => {
      const user = userEvent.setup();
      render(<Guestbook />);
      
      const nameInput = screen.getByPlaceholderText('닉네임을 입력하세요');
      const messageInput = screen.getByPlaceholderText('응원 메시지를 남겨주세요 💬');
      const submitButton = screen.getByRole('button', { name: /메시지 남기기/i });

      await user.type(nameInput, '빠른팬1');
      await user.type(messageInput, '메시지1');
      await user.click(submitButton);

      await user.type(nameInput, '빠른팬2');
      await user.type(messageInput, '메시지2');
      await user.click(submitButton);

      await waitFor(() => {
        expect(screen.getByText('빠른팬1')).toBeInTheDocument();
        expect(screen.getByText('빠른팬2')).toBeInTheDocument();
      });
    });

    it('handles special characters in name and message', async () => {
      const user = userEvent.setup();
      render(<Guestbook />);
      
      const nameInput = screen.getByPlaceholderText('닉네임을 입력하세요');
      const messageInput = screen.getByPlaceholderText('응원 메시지를 남겨주세요 💬');
      const submitButton = screen.getByRole('button', { name: /메시지 남기기/i });

      await user.type(nameInput, '테스터@#$%');
      await user.type(messageInput, '특수문자 테스트 !@#$%^&*()');
      await user.click(submitButton);

      await waitFor(() => {
        expect(screen.getByText('테스터@#$%')).toBeInTheDocument();
        expect(screen.getByText('특수문자 테스트 !@#$%^&*()')).toBeInTheDocument();
      });
    });

    it('handles emoji characters in name and message', async () => {
      const user = userEvent.setup();
      render(<Guestbook />);
      
      const nameInput = screen.getByPlaceholderText('닉네임을 입력하세요');
      const messageInput = screen.getByPlaceholderText('응원 메시지를 남겨주세요 💬');
      const submitButton = screen.getByRole('button', { name: /메시지 남기기/i });

      await user.type(nameInput, '이모지팬😊');
      await user.type(messageInput, '이모지가 들어간 메시지 🎉🎊');
      await user.click(submitButton);

      await waitFor(() => {
        expect(screen.getByText('이모지팬😊')).toBeInTheDocument();
        expect(screen.getByText('이모지가 들어간 메시지 🎉🎊')).toBeInTheDocument();
      });
    });

    it('handles very long names (at max length)', async () => {
      const user = userEvent.setup();
      render(<Guestbook />);
      
      const nameInput = screen.getByPlaceholderText('닉네임을 입력하세요');
      const longName = '가'.repeat(20); // Exactly 20 characters
      
      await user.type(nameInput, longName);
      
      expect((nameInput as HTMLInputElement).value).toBe(longName);
    });

    it('handles very long messages (at max length)', async () => {
      const user = userEvent.setup();
      render(<Guestbook />);
      
      const messageInput = screen.getByPlaceholderText('응원 메시지를 남겨주세요 💬');
      const longMessage = '가'.repeat(200); // Exactly 200 characters
      
      await user.type(messageInput, longMessage);
      
      expect((messageInput as HTMLTextAreaElement).value).toBe(longMessage);
    });
  });

  describe('Accessibility', () => {
    it('has proper labels for form inputs', () => {
      render(<Guestbook />);
      
      expect(screen.getByLabelText('이름')).toBeInTheDocument();
      expect(screen.getByLabelText('메시지')).toBeInTheDocument();
      expect(screen.getByText('이모지 선택')).toBeInTheDocument();
    });

    it('submit button has proper disabled state', () => {
      render(<Guestbook />);
      
      const submitButton = screen.getByRole('button', { name: /메시지 남기기/i });
      expect(submitButton).toHaveAttribute('disabled');
    });

    it('form inputs have proper placeholders', () => {
      render(<Guestbook />);
      
      expect(screen.getByPlaceholderText('닉네임을 입력하세요')).toBeInTheDocument();
      expect(screen.getByPlaceholderText('응원 메시지를 남겨주세요 💬')).toBeInTheDocument();
    });

    it('emoji buttons are properly typed', () => {
      render(<Guestbook />);
      
      const emojiButtons = screen.getAllByRole('button').filter(button => 
        button.textContent && ['💬', '❤️', '🔥', '👍', '🎉', '✨', '🚀', '💯'].includes(button.textContent)
      );
      
      emojiButtons.forEach(button => {
        expect(button).toHaveAttribute('type', 'button');
      });
    });
  });
});