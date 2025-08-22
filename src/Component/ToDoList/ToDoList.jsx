import { useDisclosure } from '@mantine/hooks';
import { Box, Flex, TextInput, Text, Stack, Button, Modal, ScrollArea } from '@mantine/core';
import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { library } from '@fortawesome/fontawesome-svg-core';
import { faAngleLeft, faAngleRight, faTrash } from '@fortawesome/free-solid-svg-icons';
import { useDispatch, useSelector } from 'react-redux';
import { addToDo, removeToDo } from '../Redux/features/todoSlices';
import { nextDate, previousDate } from '../Redux/features/calenderSlices';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

library.add(faAngleLeft, faAngleRight, faTrash);



const ToDoList = () => {
  const [opened, { open, close }] = useDisclosure(false);
  const [toDo, setToDo] = useState("");

  const dispatch = useDispatch();

  const selectedDate = useSelector((state) => state.Calender.date);
  const formattedDate = selectedDate.toISOString().split('T')[0];
  const toDoData = useSelector((state) => state.ToDo.toDos[formattedDate] || []);

  const empty_message = () => {
    toast.error("Enter a task!", {
      toastId: "empty-input-warning",
      position: "top-right",
      autoClose: 2000,
      pauseOnHover: true,
      draggable: true,
    });
  };
  const delete_message = () => {
    toast("Task deleted successfully!", {
      toastId: "empty-input-warning",
      position: "top-right",
      autoClose: 2000,
      pauseOnHover: true,
      draggable: true,
    });
  };
  const add_message = () => {
    toast("Task added successfully!", {
      toastId: "empty-input-warning",
      position: "top-right",
      autoClose: 2000,
      pauseOnHover: true,
      draggable: true,
    });
  };


  const sendToDoData = () => {
    
    if(toDoData.length> 0){      
      const isPresent = toDoData.reduce((acc, curr)=> {        
          if(curr.text === toDo){
            return true
          }
      },false)      

      if(isPresent){
       toast.error("Alread Exsist")
       
       return
      }
    }
    
    
    dispatch(addToDo({ text: toDo, date: formattedDate }));
    add_message()
    setToDo('');
  };

  return (
    <Box className='MainBox' bg={'#F0EFEA'} w={'100%'} h={'100vh'}>
      <Flex align={'center'} justify={'center'} w={'100%'} h={'100vh'}>
        <Box className='ToDoContainer' w={'275px'} h={'350px'} bg={'white'} style={{
          position: 'relative',
          boxShadow: "0px 0px 5px rgba(0, 0, 0, 0.10)"
        }}>
          <Flex direction={'column'} w={'100%'} h={'350px'}>
            <Box className='calender' w={'100%'} h={'40%'}>
              <Flex direction={'row'} align={'center'} w={'100%'} h={'100%'}>
                <Box className='prev' w={'10%'} ta={'center'}>
                  <Button bg={'none'} p={'0'} onClick={() => dispatch(previousDate())}>
                    <FontAwesomeIcon icon={['fas', 'angle-left']} size='2x' color='#00CE6A' />
                  </Button>
                </Box>

                <Box className='curr' w={'80%'}>
                  <Flex direction={'column'} align={'center'} gap={'5px'}>
                    <Box className='currDate'>
                      <Text size='2.15rem' fw={'700'}>{selectedDate.getDate()}</Text>
                    </Box>
                    <Box className='currDay' c={'grey'}>
                      <Text fw={'500'} size='.75rem'>
                        {selectedDate.toLocaleDateString('en-US', { weekday: 'long' })}
                      </Text>
                    </Box>
                    <Box className='currMonth'>
                      <Text size='2.15rem' fw={'700'}>
                        {selectedDate.toLocaleDateString('en-US', { month: 'long' })}
                      </Text>
                    </Box>
                    <Box className='currYear'>
                      <Text fw={'500'} size='.75rem' c={'grey'}>{selectedDate.getFullYear()}</Text>
                    </Box>
                  </Flex>
                </Box>

                <Box className='next' w={'10%'} ta={'center'}>
                  <Button bg={'none'} p={'0'} onClick={() => dispatch(nextDate())}>
                    <FontAwesomeIcon icon={['fas', 'angle-right']} size='2x' color='#00CE6A' />
                  </Button>
                </Box>
              </Flex>
            </Box>

            <ScrollArea type="never" offsetScrollbars h={'50%'}>
              <Box className='ToDoTasks' h={'50%'} m={'10px'}>
                <Stack gap={'xs'}>
                  {toDoData.map((data) => (
                    <Box key={data.id} className='tasks' bg={'#e0e0e0'} p={'3px'}>
                      <Flex direction={'row'} p={'0 5px'}>
                        <Text w={'80%'}>{data.text}</Text>
                        <Text w={'20%'} ta={'center'} c={'#00CE6A'}
                          onClick={() => {
                            dispatch(removeToDo({ id: data.id, date: formattedDate }));
                            delete_message()
                          }}>
                          <FontAwesomeIcon icon={['fas', 'trash']} />
                        </Text>
                      </Flex>
                    </Box>
                  ))}
                </Stack>
              </Box>
            </ScrollArea>
          </Flex>

          <Modal opened={opened} title={"Enter your Todo's"} onClose={close} size={"sm"}
            styles={{
              title: {
                color: '#00CE6A',
                fontWeight: 'bold',
              },
              close: {
                color: '#00CE6A',
                '&:hover': {
                  backgroundColor: '#00CE6A',
                  color: 'white',
                },
              },
              content: {
                margin: "175px",
              },
            }}>
            <Flex align={'center'} gap={'20px'}>
              <TextInput
                variant='unstyled'
                placeholder='Input placeholder'
                w={'65%'}
                value={toDo}
                onChange={(e) => setToDo(e.target.value)}
                style={{ borderBottom: "1px solid  #00CE6A" }}
                required
                data-autofocus
              />
              <Button
                variant='filled'
                color='#00CE6A'
                p={'5px 30px'}
                onClick={() => {
                  if (toDo.trim() === "") {
                    empty_message();
                  } else {
                    sendToDoData();                  }
                }}
              >
                Add
              </Button>
            </Flex>
          </Modal>

          <ToastContainer />

          <Button
            variant='filled'
            color='#00CE6A'
            style={{
              position: "absolute",
              bottom: "-16px",
              left: "50%",
              transform: "translateX(-50%)"
            }}
            radius={'xl'}
            p={'5px 30px'}
            onClick={open}>
            Add
          </Button>
        </Box>
      </Flex>
    </Box>
  );
};

export default ToDoList;