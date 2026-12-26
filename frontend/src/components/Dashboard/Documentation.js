import React, { useState } from 'react';
import {
    Dialog, DialogContent, IconButton, NativeSelect, Toolbar, Tooltip, useMediaQuery,
} from '@material-ui/core';
import { makeStyles } from '@material-ui/core/styles';
import { FaBook, FaTimes } from 'react-icons/fa';
import Markdown from 'markdown-to-jsx';
import documents from '../../documents.json';

const repository = 'zhravan/github-readme-quotes';
const useStyles = makeStyles(theme => ({
    toolbar: {
        background: theme.palette.background.paper,
        justifyContent: 'space-between',
        '& .MuiNativeSelect-icon': { color: 'inherit' },
        '& option': { background: theme.palette.background.paper },
    },
    content: {
        overflowWrap: 'anywhere',
        '& .paragraph': { margin: '1em 0' },
        '& img': { maxWidth: '100%' },
        '& pre, & table': { display: 'block', overflowX: 'auto' },
        '& pre': { padding: theme.spacing(2), background: theme.palette.action.hover },
        '& a': { color: 'inherit', textDecoration: 'underline' },
    },
}));

function DocImage({ src, alt = '', ...props }) {
    const url = new URL(src, `https://raw.githubusercontent.com/${repository}/main/`);
    return <img {...props} alt={alt} src={url.href} loading="lazy" />;
}

export default function Documentation() {
    const classes = useStyles();
    const fullScreen = useMediaQuery(theme => theme.breakpoints.down('xs'));
    const [open, setOpen] = useState(false);
    const [file, setFile] = useState(documents[0].file);
    const close = () => setOpen(false);

    function DocLink({ href, children, ...props }) {
        const url = new URL(href, `https://github.com/${repository}/blob/main/${file}`);
        return <a {...props} href={url.href} target="_blank" rel="noreferrer">{children}</a>;
    }

    return (
        <>
            <Tooltip title="Documentation">
                <IconButton color="inherit" aria-label="Documentation" onClick={() => setOpen(true)}>
                    <FaBook size={20} />
                </IconButton>
            </Tooltip>
            <Dialog open={open} onClose={close} fullWidth fullScreen={fullScreen}
                maxWidth="md" PaperProps={{ 'aria-label': 'Documentation' }}>
                <Toolbar className={classes.toolbar}>
                    <NativeSelect value={file} inputProps={{ 'aria-label': 'Document' }}
                        onChange={event => setFile(event.target.value)}>
                        {documents.map(doc => (
                            <option key={doc.file} value={doc.file}>{doc.title}</option>
                        ))}
                    </NativeSelect>
                    <IconButton color="inherit" onClick={close} aria-label="Close documentation">
                        <FaTimes size={20} />
                    </IconButton>
                </Toolbar>
                <DialogContent key={file} dividers className={classes.content}>
                    <Markdown options={{ overrides: {
                        a: DocLink,
                        img: DocImage,
                        // Some Markdown paragraphs wrap block-level HTML such as headings.
                        p: { component: 'div', props: { className: 'paragraph' } },
                    } }}>
                        {documents.find(doc => doc.file === file).content}
                    </Markdown>
                </DialogContent>
            </Dialog>
        </>
    );
}
