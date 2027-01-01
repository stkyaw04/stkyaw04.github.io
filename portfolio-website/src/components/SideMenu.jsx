import { Paper, Stack, Button, Divider } from '@mui/material';

export default function SideMenu({ pages, currentPage, onPageChange }) {
    return (
        <Paper
            elevation={3}
            square
            className="banner-menu"
            sx={{
                width: '15%',
                flexShrink: 0,
                borderRadius: 0,
                zIndex: 1
            }}
        >
            <Stack divider={<Divider flexItem />} sx={{ width: '100%' }}>
                {pages.map(({ id, label }) => {
                    const isActive = currentPage === id;

                    return (
                        <Button
                            key={id}
                            variant="text"
                            aria-current={isActive ? 'page' : undefined}
                            onClick={() => onPageChange(id)}
                            sx={{
                                borderRadius: 0,
                                justifyContent: 'flex-start',
                                px: 2,
                                py: 1.5,
                                textTransform: 'none',
                                color: isActive ? 'primary.main' : 'var(--ink)',
                                fontWeight: isActive ? 700 : 400,
                                bgcolor: 'transparent',
                                '&:hover': {
                                    bgcolor: 'rgba(255, 255, 255, 0.5)',
                                },
                            }}
                        >
                            {label}
                        </Button>
                    );
                })}
            </Stack>
        </Paper>
    );
}