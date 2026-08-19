import { describe, it, expect, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import FileUpload from '../components/FileUpload';

describe('FileUpload Component', () => {
  // Test 1: Component renders correctly
  it('should render file upload component', () => {
    render(<FileUpload />);
    expect(screen.getByText(/file\/image upload/i)).toBeInTheDocument();
    expect(screen.getByText(/click to upload/i)).toBeInTheDocument();
  });

  // Test 2: File validation - invalid file type
  it('should show error for invalid file type', async () => {
    const user = userEvent.setup();
    render(<FileUpload />);

    const file = new File(['test'], 'test.txt', { type: 'text/plain' });
    const input = screen.getByRole('button', { name: '' }).querySelector('input[type="file"]');
    
    await user.upload(input, file);

    await waitFor(() => {
      expect(screen.getByText(/only jpeg, png, gif, and webp images are allowed/i)).toBeInTheDocument();
    });
  });

  // Test 3: File validation - file too large
  it('should show error for file size exceeding limit', async () => {
    const user = userEvent.setup();
    render(<FileUpload />);

    // Create a file larger than 5MB
    const largeFile = new File(['x'.repeat(6 * 1024 * 1024)], 'large.jpg', { type: 'image/jpeg' });
    const dropZone = screen.getByText(/click to upload/i).closest('div');
    
    await user.upload(dropZone.querySelector('input[type="file"]'), largeFile);

    await waitFor(() => {
      expect(screen.getByText(/file size must be less than 5mb/i)).toBeInTheDocument();
    });
  });

  // Test 4: Valid file shows preview
  it('should show preview for valid image file', async () => {
    const user = userEvent.setup();
    render(<FileUpload />);

    const validFile = new File(['image'], 'test.jpg', { type: 'image/jpeg' });
    Object.defineProperty(validFile, 'size', { value: 1024 * 1024 }); // 1MB
    
    const input = screen.getByRole('button', { name: '' }).querySelector('input[type="file"]');
    await user.upload(input, validFile);

    await waitFor(() => {
      expect(screen.getByText('test.jpg')).toBeInTheDocument();
    });
  });

  // Test 5: Upload button is disabled without file
  it('should disable upload button when no file is selected', () => {
    render(<FileUpload />);
    const uploadButton = screen.getByRole('button', { name: /upload file/i });
    expect(uploadButton).toBeDisabled();
  });

  // Test 6: Clear button removes selected file
  it('should clear file selection when clear button is clicked', async () => {
    const user = userEvent.setup();
    render(<FileUpload />);

    const validFile = new File(['image'], 'test.jpg', { type: 'image/jpeg' });
    Object.defineProperty(validFile, 'size', { value: 1024 * 1024 });
    
    const input = screen.getByRole('button', { name: '' }).querySelector('input[type="file"]');
    await user.upload(input, validFile);

    await waitFor(() => {
      expect(screen.getByText('test.jpg')).toBeInTheDocument();
    });

    const clearButton = screen.getByRole('button', { name: /clear/i });
    await user.click(clearButton);

    expect(screen.queryByText('test.jpg')).not.toBeInTheDocument();
    expect(screen.getByText(/click to upload/i)).toBeInTheDocument();
  });
});
