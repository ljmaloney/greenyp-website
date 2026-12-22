
import { useSignUpFormConfig } from './useSignUpFormConfig';
import { useSignUpSubmission } from './useSignUpSubmission';

export const useSignUpForm = (selectedPlan: string) => {
  const form = useSignUpFormConfig(selectedPlan);
  const { loading, error, isSystemError, isDuplicateEmail, handleSubmit, resetError } = useSignUpSubmission();

  const onSubmit = (...[data, selectedSubscription, categories]: Parameters<typeof handleSubmit>) => {
    handleSubmit(data, selectedSubscription, categories);
  };

  return {
    form,
    loading,
    onSubmit,
    error,
    isSystemError,
    isDuplicateEmail,
    resetError
  };
};
