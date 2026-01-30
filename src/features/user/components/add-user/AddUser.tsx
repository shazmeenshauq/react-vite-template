import { Card, Input, Modal, Row, Col, Flex } from 'antd';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { addUserInitialValues, addUserSchema } from './type';
import { Box, Form, StyledButton, Text } from '@components';
import { useAddUserMutation } from '@/store/features/userApi';

const AddUser = () => {
  const [addUser] = useAddUserMutation();

  const {
    handleSubmit,
    control,
    reset,
    formState: { errors, isValid },
  } = useForm({
    resolver: yupResolver(addUserSchema),
    defaultValues: {
      ...addUserInitialValues,
    },
  });
  const onSubmit = async (data) => {
    try {
      const res = await addUser(data).unwrap();
      if (res) {
        reset(); // resets the form with initial values
      }
    } catch (e) {
      Modal.error({
        title: 'Something went wrong',
        content: e?.data?.message || 'Failed to add user',
      });
    }
  };

  return (
    <Card>
      <Form onSubmit={handleSubmit(onSubmit)} mt={24}>
        <Box width="80%" margin="auto">
          <Row gutter={[20, 20]}>
            <Col span={12}>
              <Flex flexDirection="column" gap={8} width="100%">
                <Text variant="inputLabel">Add User</Text>
                <Controller
                  name="username"
                  control={control}
                  render={({ field }) => <Input {...field} />}
                />
                {errors.username && (
                  <Text variant="error">{errors?.username?.message}</Text>
                )}
              </Flex>
            </Col>
          </Row>
          <Flex gap={24} justify="center" align="center" mt="40px">
            <StyledButton variant="primary" type="submit" disabled={!isValid}>
              Submit
            </StyledButton>
          </Flex>
        </Box>
      </Form>
    </Card>
  );
};
AddUser.propTypes = {};

export default AddUser;
